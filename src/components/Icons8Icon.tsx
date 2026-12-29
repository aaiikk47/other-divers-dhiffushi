export type OtherDiversIconName =
  | 'scuba'
  | 'boat'
  | 'clock'
  | 'marker'
  | 'whatsapp'
  | 'mail'
  | 'arrowRight';

const ICON_IDS: Record<OtherDiversIconName, string> = {
  scuba: 'HatqtjNnyi0X',
  boat: '9oKunbP841Gh',
  clock: 'XdZVXJkdvFcH',
  marker: 'UWhAowPtfHVX',
  whatsapp: 'nAWVyuNAXlYM',
  mail: 'zlRMqdmMvK3c',
  arrowRight: 'OPWIPDD2eFiB',
};

interface Icons8IconProps {
  name: OtherDiversIconName;
  color?: string;
  size?: number;
  className?: string;
}

export function Icons8Icon({
  name,
  color = '061829',
  size = 18,
  className = '',
}: Icons8IconProps) {
  const hex = color.replace('#', '');
  return (
    <img
      src={`https://img.icons8.com/?id=${ICON_IDS[name]}&format=png&size=48&color=${hex}`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      className={`inline-block shrink-0 object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
