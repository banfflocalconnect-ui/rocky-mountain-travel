export const ROCKIES_PHOTOS = {
  calgary: {
    src: "/images/calgary-skyline.jpg",
    cardSrc: "/images/calgary-skyline-card.jpg",
    alt: {
      en: "Calgary skyline seen from the open foothills",
      zh: "从山麓远眺卡尔加里市中心天际线",
    },
    artist: "Sharon Hahn Darlin",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:Calgary,_Canada_April_2022_-_Skyline.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  banff: {
    src: "/images/banff-town.jpg",
    cardSrc: "/images/banff-town-card.jpg",
    alt: {
      en: "Banff Avenue framed by mountain peaks in Banff, Alberta",
      zh: "加拿大阿尔伯塔省班夫镇的街景与落基山峰",
    },
    artist: "Marek Slusarczyk",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:28_Banff_town_-_travel_destination_in_Alberta,_Canada.jpg",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
  },
  lakeLouise: {
    src: "/images/lake-louise.jpg",
    cardSrc: "/images/lake-louise-card.jpg",
    alt: {
      en: "Turquoise Lake Louise beneath the peaks of Banff National Park",
      zh: "班夫国家公园雪峰环绕下的碧绿色露易丝湖",
    },
    artist: "Chensiyuan",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:1_lake_louise_pano_2019.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  moraineLake: {
    src: "/images/moraine-lake.jpg",
    cardSrc: "/images/moraine-lake-card.jpg",
    alt: {
      en: "Sunrise over Moraine Lake in Banff National Park, Alberta",
      zh: "日出时分的阿尔伯塔省班夫国家公园梦莲湖",
    },
    artist: "Chensiyuan",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:1_moraine_lake_pano_2019.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
} as const;

export type PhotoId = keyof typeof ROCKIES_PHOTOS;
