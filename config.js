window.APP_CONFIG = {
  "appName": {
    "ar": "كيو للتحميل",
    "en": "KYU Downloader"
  },
  "tagline": {
    "ar": "حمّل الفيديوهات والصوتيات بسرعة فائقة وجودة عالية مباشرة إلى هاتفك.",
    "en": "Download videos and audio at blazing speed in high quality straight to your phone."
  },
  "currentVersion": {
    "version": "v1.2.0",
    "versionCode": 4,
    "releaseDate": "2026-12-14",
    "size": "67.6 MB",
    "minAndroid": "Android 7.0+",
    "arch": "arm64-v8a",
    "apkUrl": "https://github.com/itbess92/kyu-downloader/releases/download/v1.2.0/kyu-downloader-v1.2.0.apk",
    "notes": {
      "ar": [
        "إضافة نظام فحص التحديثات التلقائي داخل التطبيق (الاختياري والإجباري).",
        "إضافة بنر إعلاني ذكي يدعم الصور المتحركة GIF والفيديو القصير MP4 وأكواد الشبكات.",
        "ربط التطبيق مباشرة بالموقع لإدارة الإعلانات والتحديثات عن بُعد."
      ],
      "en": [
        "Added automatic in-app update checker (optional & forced updates).",
        "Added smart ad banner supporting animated GIF, short MP4 video & ad networks.",
        "Connected app directly to the website for remote ads and update management."
      ]
    }
  },
  "previousVersions": [
    {
      "version": "v1.1.1",
      "releaseDate": "2026-12-14",
      "size": "67.6 MB",
      "minAndroid": "Android 7.0+",
      "apkUrl": "https://github.com/itbess92/kyu-downloader/releases/download/v1.1.1/kyu-downloader-v1.1.1.apk",
      "notes": {
        "ar": [
          "إصلاح مشكلة توقف التطبيق عند التشغيل الأول بعد التثبيت.",
          "تحسين استقرار محرك التحميل (yt-dlp + FFmpeg + aria2c).",
          "تسريع معالجة الروابط المشتركة مباشرة من التطبيقات الأخرى."
        ],
        "en": [
          "Fixed app launch crash immediately after installation.",
          "Improved stability of the download engine (yt-dlp + FFmpeg + aria2c).",
          "Faster processing for links shared directly from other apps."
        ]
      }
    },
    {
      "version": "v1.1.0",
      "releaseDate": "2026-12-10",
      "size": "67.2 MB",
      "minAndroid": "Android 7.0+",
      "apkUrl": "#download-v1.1.0",
      "notes": {
        "ar": [
          "دعم التحميل في الخلفية مع إشعار تقدم مباشر.",
          "إضافة خيار التحميل الصوتي المنفصل بجودة عالية."
        ],
        "en": [
          "Added background download support with live progress notification.",
          "Added standalone high-quality audio extraction option."
        ]
      }
    },
    {
      "version": "v1.0.0",
      "releaseDate": "2026-12-01",
      "size": "65.8 MB",
      "minAndroid": "Android 7.0+",
      "apkUrl": "#download-v1.0.0",
      "notes": {
        "ar": [
          "الإصدار الأول من تطبيق كيو للتحميل بواجهة عربية داكنة.",
          "دعم لصق الروابط السريع وحفظ الوسائط في المعرض."
        ],
        "en": [
          "Initial release of KYU Downloader with dark UI.",
          "Quick clipboard paste support and gallery media saving."
        ]
      }
    }
  ],
  "screenshots": [
    {
      "id": "home",
      "title": {
        "ar": "الواجهة الرئيسية ولصق الرابط",
        "en": "Home & Quick Link Paste"
      },
      "imageUrl": null
    },
    {
      "id": "quality",
      "title": {
        "ar": "اختيار الجودة والصيغة",
        "en": "Quality & Format Selection"
      },
      "imageUrl": null
    },
    {
      "id": "downloads",
      "title": {
        "ar": "متابعة التنزيلات النشطة",
        "en": "Active Downloads Manager"
      },
      "imageUrl": null
    }
  ],
  "ads": {
    "topBanner": {
      "enabled": true,
      "type": "image",
      "mediaUrl": "https://raw.githubusercontent.com/itbess92/kyu-downloader/main/assets/ads/web-1797256615713-kyu-manafith-banner-728x90.gif",
      "targetUrl": "https://kyu-downloader.example.com",
      "networkHtml": "",
      "title": {
        "ar": "مساحة إعلانية ذكية — تدعم الفيديو القصير و GIF وأكواد الشبكات",
        "en": "Smart Ad Banner — Supports Short Video, GIF & Ad Networks"
      }
    },
    "bottomBanner": {
      "enabled": true,
      "type": "network_placeholder",
      "mediaUrl": "",
      "targetUrl": "#",
      "networkHtml": "",
      "title": {
        "ar": "مساحة بنر الشبكة الإعلانية (728×90 متجاوب)",
        "en": "Ad Network Banner Slot (728×90 Responsive)"
      }
    }
  }
};
