---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f22a506941201797042d4a5eab65c5329983fb8352375bd3f2932759a352be2b
title: Render Non-Western Characters in OTE Templates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/campaign-development/open-time-email-campaigns-templates/render-non-western-characters.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/render-non-western-characters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21e4ee9e4d855e14318131ff7b8469b591f66b5dbe710a559e521f5899c01965
products:
  - Salesforce Personalization
---
# Render Non-Western Characters in OTE Templates

Along with personalizing content and product recommendations sent via email campaigns at open time, Marketing CLoud Personalization Open Time Email (OTE) item templates enable you to build localized email campaigns for recipients in some non-Western locales. The Noto Sans CJK fonts are built in to the OTE image generator, so the following fonts can be used in OTE templates to display text in Simplified Chinese, Traditional Chinese, Japanese, or Korean.

- Noto Sans CJK SC
- Noto Sans CJK TC
- Noto Sans CJK JP
- Noto Sans CJK KR

**note:** Previously, we recommended loading the Noto Sans CJK SC/TC/JP/KR fonts from [Google Fonts](https://fonts.google.com/) as web fonts. Now that the Noto Sans CJK fonts are built in to the OTE image generator, using web fonts is no longer necessary and is highly discouraged. Non-Western languages other than Simplified Chinese, Traditional Chinese, Japanese, or Korean, are currently not supported. If you need support for another non-Western language, please submit a feature request to [Salesforce IdeaExchange](https://trailblazer.salesforce.com/ideaSearch?filter=Marketing+%3E+Interaction+Studio).

The following code sample shows how to use the [Noto Sans CJK JP](https://fonts.google.com/specimen/Noto+Sans+JP) font in an OTE item template to render the product label `彼らの機器や装置はすべて生命体だ。` in Japanese:

```html
<!--CSS declarations-->
<style>
  body {
    padding: 12px;
  }

  .product-label {
    font-family: "Noto Sans", "Noto Sans CJK JP", sans-serif;
    font-size: 12px;
    margin: 10px;
  }

  .product-image {
    width: 160px;
    display: block;
    margin-left: auto;
    margin-right: auto;
  }
</style>

<!--Item content block-->
<div><img src="${item.imageUrl}" class="product-image" /></div>
<div class="product-label">彼らの機器や装置はすべて生命体だ。</div>
```

**important:** Personalization OTE templates _do not_ support multiple locales.

## See Also

- [Salesforce IdeaExchange](https://trailblazer.salesforce.com/ideaSearch?filter=Marketing+%3E+Interaction+Studio)
