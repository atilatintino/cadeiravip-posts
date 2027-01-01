import type { ComponentType } from 'react';
import { Composition, Freeze, useCurrentFrame } from 'remotion';
import { pauta } from './pauta';
import { Demonstracao, DEMONSTRACAO_DURATION } from './social/Demonstracao';
import { DicaRapida, DICA_DURATION } from './social/DicaRapida';
import { DorSolucao, DOR_SOLUCAO_DURATION } from './social/DorSolucao';
import { PerguntaResposta, PERGUNTA_DURATION } from './social/PerguntaResposta';
import { PerfilCompositions } from './perfil';
import { StoryCompositions } from './stories';
import { WhatsappIA, DURATION } from './WhatsappIA';

const templates = {
  A: { component: DorSolucao, duration: DOR_SOLUCAO_DURATION },
  B: { component: Demonstracao, duration: DEMONSTRACAO_DURATION },
  C: { component: DicaRapida, duration: DICA_DURATION },
  D: { component: PerguntaResposta, duration: PERGUNTA_DURATION },
} as const;

// O quadro 0 é o vídeo já montado (1 s antes do fim, antes do fade): o Instagram usa o começo do vídeo na grade.
const withCover = (Template: ComponentType<any>, duration: number) => (props: any) =>
  useCurrentFrame() === 0 ? (
    <Freeze frame={duration - 30}>
      <Template {...props} />
    </Freeze>
  ) : (
    <Template {...props} />
  );

const covered = Object.fromEntries(Object.entries(templates).map(([k, t]) => [k, withCover(t.component as ComponentType<any>, t.duration)]));

export const Root = () => (
  <>
    <Composition id="WhatsappIA" component={WhatsappIA} durationInFrames={DURATION} fps={30} width={960} height={600} />
    <PerfilCompositions />
    <StoryCompositions />
    {pauta.map((e) => {
      const t = templates[e.template];
      return (
        <Composition
          key={e.id}
          id={e.id}
          component={covered[e.template]}
          durationInFrames={t.duration}
          fps={30}
          width={1080}
          height={1920}
          defaultProps={e.props}
        />
      );
    })}
  </>
);
