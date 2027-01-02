---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e55a508a27c6b21de00275dd6de087a61a5cf5f7d9104aa7d9a6ebf7930b840
title: 3.1.1 Language of Page (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/311-language-of-page.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/311-language-of-page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57c0a24426aad5cfa77941739b37c4336709ae0ffe38b0f71a573ad65e10fb61
---
# 3.1.1 Language of Page (A)

Success Criterion (SC) 3.1.1 Language of Page requires that a page's primary language be defined with the `lang` attribute on the `<html>` element. This lets screen readers pronounce page content correctly.

## Benefits

SC 3.1.1 Language of Page benefits screen reader users such as individuals who are blind or low vision. Screen readers use different voices depending on the language spoken. When content is marked up in the correct language, screen readers can pronounce words correctly and page content is understandable.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

The page's primary language must be defined using the `lang` attribute on the `<html>` element. For example, if the page's primary language is English:

```html
<html lang="en">
```

This SC is different in scope from [3.1.2 Language of Parts](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/312-language-of-parts.md):

- 3.1.1 Language of Page refers to the primary page language.
- 3.1.2 Language of Parts refers to any content that is in a language other than the primary page language.

For example, if the page's content is mainly in English, the **primary page language** is English. If it has a Spanish-language link to a Spanish version of the page with the link text "Español," then that link must have its language marked up correctly to convey to assistive technology such as screen readers that it is in Spanish:

```html
<html lang="en">
<p>
The content of this example page is in English.
</p>
<p lang="es">
<a href="http://www.example.com/">Español</a>
</p>
</html>
```

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

1. Open the inspector/dev tools in the browser. For instance, in Chrome, right-click an element and select **Inspect**.
2. Locate the `<html>` tag in the inspector and check that:

   - There is a `lang` attribute on the tag.
   - The language is correctly specified and matches the primary language of the page (for example, `<html lang="en">` for English).

   If the `lang` attribute is missing or does not match the page's primary language, it is a bug.

3. For a list of all possible language codes, see the [IANA Language Subtag Registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry).

## Example bugs

- The page is missing a `lang` attribute on the `<html>` tag.
- The language specified in the `lang` attribute does not match the primary language of the page.
- If the user is able to switch between languages on the page, switching the language of the entire page does not also update the programmatic `lang` attribute.

## Not a bug

- No additional requirements.

## Techniques and bug fix recommendations

- Make sure there is a `lang` attribute on the `<html>` tag and that it correctly matches the page's primary language.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                        |
| ---------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | The page does not have a `lang` attribute on the `<html>` tag that matches the primary language of the page's content. |

## Resources

- Success Criterion: [3.1.1 Language of Page](https://www.w3.org/WAI/WCAG22/Understanding/language-of-page.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 3.1.1 Language of Page](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/a/wcag20a/3.1.1/)
