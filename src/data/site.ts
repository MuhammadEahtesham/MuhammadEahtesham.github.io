/**
 * Details shared by both languages.
 * Text in [[double brackets]] is a placeholder. It shows up highlighted on the
 * site, and `npm run todo` lists every one that is left.
 */
export const site = {
  name: 'Ehti',
  handle: 'ehti', // shown as "ehti:~$" at the top left
  email: 'eahtesham97@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muhammadeahtesham', // full https:// address
  github: 'https://github.com/MuhammadEahtesham', // full https:// address
  /**
   * Animation beside the About text. To swap it, replace the two files in public/media/
   * and update the size here and `about.imageAlt` in en.ts and de.ts.
   * `still` is shown to visitors who have turned animations off. Set to null to remove it.
   */
  aboutImage: { src: '/media/about.gif', still: '/media/about-still.png', width: 640, height: 360 } as
    | { src: string; still: string; width: number; height: number }
    | null,
  /** While true, search engines are told not to index the site. */
  draft: false as boolean,
};
