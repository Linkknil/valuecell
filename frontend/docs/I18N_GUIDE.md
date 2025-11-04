# 前端国际化（i18n）使用指南

## 概述

本项目已集成完整的国际化系统，支持多种语言切换。前端使用 `i18next` 和 `react-i18next` 库实现国际化功能。

## 安装依赖

首先需要安装必要的依赖包：

```bash
cd frontend
bun add i18next react-i18next i18next-browser-languagedetector
# 或者使用 npm
npm install i18next react-i18next i18next-browser-languagedetector
```

## 项目结构

```
frontend/src/
├── locales/              # 语言文件目录
│   ├── en-US.json       # 英文（美国）
│   ├── zh-Hans.json     # 中文（简体）
│   └── zh-Hant.json     # 中文（繁體）
├── api/
│   └── i18n.ts          # i18n API调用
├── lib/
│   └── i18n.ts          # i18n配置和初始化
└── hooks/
    └── use-i18n.ts      # 自定义Hook
```

## 使用方法

### 1. 在组件中使用翻译

```tsx
import { useI18n } from "@/hooks/use-i18n";

function MyComponent() {
  const { t } = useI18n();
  
  return (
    <div>
      <h1>{t("settings.general")}</h1>
      <p>{t("settings.general_description")}</p>
    </div>
  );
}
```

### 2. 切换语言

```tsx
import { useI18n } from "@/hooks/use-i18n";

function LanguageSwitcher() {
  const { currentLanguage, setLanguage, languages } = useI18n();
  
  return (
    <select 
      value={currentLanguage} 
      onChange={(e) => setLanguage(e.target.value)}
    >
      {Object.entries(languages).map(([code, name]) => (
        <option key={code} value={code}>{name}</option>
      ))}
    </select>
  );
}
```

### 3. 使用翻译键

翻译键使用点号分隔的层级结构，例如：
- `common.save` - 通用保存按钮
- `navigation.home` - 导航首页
- `settings.general` - 设置常规
- `home.hello_investor` - 首页问候语

### 4. 带变量的翻译

在语言文件中可以使用 `{variable}` 语法，例如：

```json
{
  "app": {
    "version": "Version {version}",
    "copyright": "© {year} ValueCell. All rights reserved."
  }
}
```

使用时：

```tsx
const { t } = useI18n();
t("app.version", { version: "1.0.0" });
t("app.copyright", { year: "2025" });
```

## 添加新语言

1. 在 `frontend/src/locales/` 目录下创建新的语言文件，例如 `fr-FR.json`
2. 在 `frontend/src/lib/i18n.ts` 中导入并添加到 `resources` 对象
3. 在 `frontend/src/hooks/use-i18n.ts` 中添加语言显示名称

示例：

```typescript
// lib/i18n.ts
import frFR from "@/locales/fr-FR.json";

const resources = {
  // ... 其他语言
  "fr-FR": {
    translation: frFR,
  },
};

// hooks/use-i18n.ts
languages: {
  "en-US": "English (US)",
  "zh-Hans": "中文（简体）",
  "zh-Hant": "中文（繁體）",
  "fr-FR": "Français", // 新增
},
```

## 与后端API集成

系统已配置与后端i18n API的集成：

- **获取支持的语言列表**: `getSupportedLanguages()`
- **获取当前配置**: `getI18nConfig()`
- **设置语言**: `setLanguage(language)`
- **翻译键**: `translateKey(key, language?, variables?)`

语言切换时会自动同步到后端API。

## 语言文件结构

语言文件采用JSON格式，建议按功能模块组织：

```json
{
  "common": {
    "save": "保存",
    "cancel": "取消"
  },
  "navigation": {
    "home": "首页",
    "settings": "设置"
  },
  "settings": {
    "general": "常规",
    "language": "语言"
  }
}
```

## 最佳实践

1. **翻译键命名**: 使用有意义的键名，遵循 `模块.功能` 的层级结构
2. **保持一致性**: 确保所有语言文件包含相同的键
3. **提取公共文本**: 将常用的文本放在 `common` 模块中
4. **测试翻译**: 切换语言后检查所有文本是否正确显示
5. **性能优化**: 使用 `useMemo` 缓存翻译结果（如果需要）

## 当前支持的语言

- English (US) - `en-US`
- 中文（简体） - `zh-Hans`
- 中文（繁體） - `zh-Hant`

## 注意事项

1. 语言切换会保存在 `localStorage` 中，键名为 `i18n_language`
2. 如果没有保存的语言设置，系统会自动检测浏览器语言
3. 默认语言为 `en-US`
4. HTML `lang` 属性会根据当前语言自动更新

## 故障排除

如果遇到翻译不显示的问题：

1. 检查语言文件是否存在且格式正确
2. 确认翻译键是否正确
3. 检查 `i18n` 是否已正确初始化（在 `root.tsx` 中导入）
4. 查看浏览器控制台是否有错误信息
