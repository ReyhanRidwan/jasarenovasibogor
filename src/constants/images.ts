/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Helper to optimize Cloudinary URLs as requested by Technical Directive
export function optimizeCloudinaryUrl(url: string): string {
  if (!url) return '';
  if (url.includes('cloudinary.com')) {
    // If the URL has the standard upload path, inject/replace with optimized parameters
    if (url.includes('/upload/q_auto/f_auto/')) {
      return url.replace('/upload/q_auto/f_auto/', '/upload/f_auto,q_auto,w_1200,c_limit/');
    }
    return url.replace('/upload/', '/upload/f_auto,q_auto,w_1200,c_limit/');
  }
  return url;
}

export const IMAGES = {
  // Home Hero Slider (FADE carousel)
  hero: [
    optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg'),
    optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg')
  ],

  // Service highlight support background
  serviceHighlight: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941746/naksha-banwao-3ddHcjHmiGw-unsplash_jdslxv.jpg'),

  // Home Portofolio Before & After
  portfolioBeforeAfter: {
    before: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941823/sebastian-herrmann-ysqlsEnWpLg-unsplash_pbv806.jpg'),
    after: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941801/ronnie-george-S0-e9aITeHc-unsplash_ogymgo.jpg')
  },

  // Projects Pages
  projects: [
    {
      id: 1,
      title: 'Pembangunan Vila Mewah Sentul',
      category: 'Bangun Baru',
      desc: 'Proyek pembangunan hunian peristirahatan berkonsep modern minimalis di kawasan pegunungan Sentul.',
      challenge: 'Lahan berkontur miring ekstrim dengan risiko pergeseran tanah tinggi.',
      solution: 'Pembuatan fondasi bored pile sedalam 8 meter diperkuat dengan dinding penahan tanah (retaining wall) beton bertulang sistem estetik.',
      before: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941813/sandy-millar-u1KG_wZTnkg-unsplash_kglxsg.jpg'),
      after: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg'),
      gallery: [
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941776/roberto-nickson-emqnSQwQQDo-unsplash_vrhxtd.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941755/naksha-banwao-nAFuA8t5K9Y-unsplash_v8sxdy.jpg')
      ]
    },
    {
      id: 2,
      title: 'Renovasi Total Rumah Kolonial Bogor',
      category: 'Renovasi Rumah',
      desc: 'Transformasi menyeluruh bangunan tua bersejarah menjadi hunian kontemporer industrial yang efisien energi.',
      challenge: 'Struktur atap kayu lapuk parah dan tata ruang awal yang sangat gelap serta pengap.',
      solution: 'Mengganti seluruh kuda-kuda dengan baja ringan, meninggikan ceiling hingga 4 meter, serta membuat void kaca besar di tengah rumah untuk pencahayaan alami.',
      before: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941769/olek-buzunov-cm-gqu42F20-unsplash_gmblqa.jpg'),
      after: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg'),
      gallery: [
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941832/serhat-beyazkaya-ayWgRkCk2sQ-unsplash_whjzpo.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941885/zac-gudakov-ztWpwTEx728-unsplash_b2wvie.jpg')
      ]
    },
    {
      id: 3,
      title: 'Interior & Furnitur Apartemen Bogor Raya',
      category: 'Arsitektur & Interior',
      desc: 'Desain interior modern fungsional untuk memaksimalkan ruang terbatas dengan sistem penyimpanan cerdas.',
      challenge: 'Luas ruang terbatas (tipe 36) namun klien menginginkan ruang multifungsi fungsional lengkap.',
      solution: 'Penerapan konsep jepandi (Japanese-Scandinavian) dengan custom built-in furniture lipat (murphy bed) dan sekat kaca transparan hangat.',
      before: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941363/house_decoration_fgbtju.jpg'),
      after: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941867/spacejoy-YI2YkyaREHk-unsplash_t2s8ka.jpg'),
      gallery: [
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg'),
        optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941100/collov-home-design-4_jQL4JCS98-unsplash_borowp.jpg')
      ]
    }
  ],

  // Services Pages Map / List
  services: {
    bangunBaru: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg'),
    renovasiRumah: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg'),
    arsitekturInterior: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg'),
    kontraktorUmum: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941346/etienne-girardet-sgYamIzhAhg-unsplash_vvnxjq.jpg')
  },

  // About Us Page
  about: {
    team: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941792/ronnakorn-triraganon-IvEYfb-3B70-unsplash_fwhdz6.jpg'),
    founder: optimizeCloudinaryUrl('https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778943896/15ba0e3c10587844c0e73ad425d1adcd_gedrjd.jpg')
  },

  // Fallback placeholder image (from system instructions image selection strategy)
  fallback: 'https://picsum.photos/seed/construction/800/600'
};
