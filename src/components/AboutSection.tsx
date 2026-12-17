import { SafeImage } from './SafeImage';

const PILLARS = [
  {
    index: '01.',
    title: 'Atenção ao detalhe',
    description:
      'Cada transição, contorno e acabamento é trabalhado com calma e rigor para respeitar o formato do teu rosto e cabelo.',
  },
  {
    index: '02.',
    title: 'Ambiente sofisticado',
    description:
      'Um espaço pensado ao pormenor, onde conforto, iluminação cuidada e música certa criam uma pausa tranquila no teu dia.',
  },
  {
    index: '03.',
    title: 'Cuidado e profissionalismo',
    description:
      'Equipamento profissional esterilizado, ferramentas de precisão e atendimento dedicado em cada marcação.',
  },
];

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="py-20 lg:py-28 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Real Interior Photography Collage */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="col-span-2 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-80 overflow-hidden rounded-sm border border-white/10 bg-[#151515]">
              <SafeImage
                src="/assets/aistudio/Screenshot_20261217-123351_728f8327.jpg"
                alt="Interior da Gonçalo Santos Barber Shop com cadeira clássica e frase inspiradora na parede"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-sm border border-white/10 bg-[#151515]">
              <SafeImage
                src="/assets/aistudio/Screenshot_20261217-123334_829609a2.jpg"
                alt="Bancada com tesouras profissionais, espelho iluminado e pulverizador Gonçalo Santos Barber"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-sm border border-white/10 bg-[#151515]">
              <SafeImage
                src="/assets/aistudio/Screenshot_20261217-123343_31ca42fd.jpg"
                alt="Zona de receção e espera confortável da barbearia"
                className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
          </div>

          {/* Right Column: Editorial Narrative + 3 Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C9A04A]">
                SOBRE A BARBEARIA
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold leading-[1.12] text-white [text-wrap:balance]">
                ONDE O TEU ESTILO GANHA IDENTIDADE.
              </h2>

              <p className="text-base text-[#A5A5A5] leading-relaxed">
                A Gonçalo Santos Barber Shop é um espaço dedicado à arte da
                barbearia, onde cada detalhe importa. Com um ambiente
                cuidadosamente pensado, equipamentos profissionais e atenção ao
                detalhe, proporcionamos uma experiência de cuidado masculino que
                vai além do corte tradicional.
              </p>
            </div>

            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.index}
                  className="py-5 flex items-baseline gap-5"
                >
                  <span className="font-serif text-xl font-semibold text-[#C9A04A] tabular-nums shrink-0">
                    {pillar.index}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-sans text-base font-semibold text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#A5A5A5] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
