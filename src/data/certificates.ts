/*
 * Certificates shown in the About section. Each entry is transcribed from the
 * certificate file itself; the file and its preview live in /public/certificates.
 */
export interface Certificate {
  title: string;
  issuer: string;
  /** ISO date the course was passed. */
  date: string;
  credentialId: string;
  /** Full certificate (PDF). */
  file: string;
  /** Preview image of the certificate. */
  preview: string;
}

export const certificates: Certificate[] = [
  {
    title: 'Introduction to Penetration Testing',
    issuer: 'Centri',
    date: '2026-12-16',
    credentialId: '702304564',
    file: '/certificates/centri-intro-penetration-testing.pdf',
    preview: '/certificates/centri-intro-penetration-testing.webp',
  },
];
