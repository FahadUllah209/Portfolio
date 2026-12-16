import { P_CLASS, at } from '@/lib/layout';

const HOVER =
  'transition duration-200 hover:z-5 hover:-translate-y-[.7em] hover:scale-103 hover:shadow-[.7em_1.4em_2.2em_rgba(0,0,0,.38)] ' +
  'focus-visible:z-5 focus-visible:outline-[length:max(2px,.3em)] focus-visible:outline-poster-red focus-visible:outline-offset-[.3em]';

/** A framed poster. `pos` = [[portrait x,y,w,h], [wide x,y,w,h]] */
export default function Frame({ as: Tag = 'div', pos, border = 'border-wood', interactive = false, className = '', style, children, ...rest }) {
  return (
    <Tag
      className={`${P_CLASS} z-1 flex flex-col justify-between gap-[.5em] overflow-hidden border-[length:max(3px,.75em)] p-[max(3px,.8em)] no-underline shadow-[.4em_.7em_1.4em_rgba(0,0,0,.3)] ${border} ${interactive ? HOVER : ''} ${className}`}
      style={{ ...at(pos[0], pos[1]), ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
