---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5095b4f076ed691cf964aa2e76e35a7e2655543a06bf1512119ebf499f1ca9a3
title: 3.1.2 Language of Parts (AA)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/312-language-of-parts.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/312-language-of-parts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b386272b2aaf13f023d6d26ecc024c07f0db486c02c1d5d72a47f736efe87a9
---
# 3.1.2 Language of Parts (AA)

Success Criterion (SC) 3.1.2 Language of Parts requires that any content outside the page's primary language have its language defined with the `lang` attribute on the parent element. This lets screen readers pronounce that content correctly.

## Benefits

SC 3.1.2 Language of Parts benefits screen reader users, such as individuals who are blind or have low vision. Screen readers use different voices depending on the language of the content. When content outside the page's primary language is marked up in the correct language, screen readers can pronounce words in different languages correctly, and page content is understandable.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

The language of any content outside the page's primary language must be defined using the `lang` attribute on the parent element.

This SC is different in scope from [3.1.1 Language of Page](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/311-language-of-page.md):

- 3.1.1 Language of Page refers to the primary page language.
- 3.1.2 Language of Parts refers to any content that is in a language other than the primary page language.

For example, if the page's content is mainly in English, the **primary page language** is English. If it has a Spanish-language link to a Spanish version of the page with the link text "Español," then that link must be marked up separately to convey to assistive technology such as screen readers that it is in Spanish:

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

1. Right-click an element that contains content in a language outside the page's primary language, and select **Inspect**.
2. Check that:

   - There is a `lang` attribute on the element.
   - The language is correctly specified and matches the language of the content outside the page's primary language.

   If the `lang` attribute is missing or does not match the language of the content, it is a bug.

3. For a list of all possible language codes, see the [IANA Language Subtag Registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry).

## Example bugs

- The page is missing a `lang` attribute on the element containing content in a language outside the page's main language, and/or the language specified in the `lang` attribute does not match the language of the content.

## Not a bug

- No additional requirements.

## Techniques and bug fix recommendations

- Make sure there is a `lang` attribute on any elements in a language outside the page's primary language, and that it correctly matches the language of that part.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                                                                                         |
| ---------------------------------- | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | When there's a change in language (for example, a section of the page in another language than the rest of the page), that change is not communicated programmatically. |

## Resources

- Success Criterion: [3.1.2 Language of Parts](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 3.1.2 Language of Parts](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/aa/wcag20aa/3.1.2/3.1.2.a)
