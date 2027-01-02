---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7af84348991ec2813c4f28a6b1a962dfa543f68c7627dbad058e37387cec55e4
title: 2.4.2 Page Titled (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/242-page-titled.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/242-page-titled.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ba16675980552299aba3d9422981106181f762668329e82cadbff9c505966c0
---
# 2.4.2 Page Titled (A)

Success Criterion (SC) 2.4.2 Page Titled requires that each page has a descriptive title in the `<head>` of the page. Screen reader users in particular rely on the title to understand a page's purpose.

## Benefits

Success Criterion (SC) 2.4.2 Page Titled benefits primarily screen reader users who are blind or have low vision and can't visually scan a page to see its purpose. It also benefits all users by allowing them to quickly identify whether the page is relevant to their needs. Screen readers announce the page title first when a page loads or when the user navigates to a new tab. If there is no title provided, the screen reader announces only the URL of the page, which is verbose and typically not meaningful.

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

Each page must have a descriptive title provided in the `<head>` of the page, for example:

```html
<head>
  <title>Home | Salesforce</title>
</head>
```

While WCAG doesn't strictly mandate that pages require unique titles, a title must be specific enough to distinguish the page's purpose from other pages in the application. If a title is so generic that it applies to multiple different views (for example, "Salesforce"), it's a bug because it fails to describe the specific topic of that page.

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Best practices

- The page title should match the `<h1>` of the page, as that is usually the page's primary topic.
- Page titles should be unique.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

There are several ways to test for page titles:

- In the browser window, hover over the page tab to read the full page title. Make sure the title is meaningful.
- Inspect the HTML and look for a `<title>` element inside the `<head>` element. Make sure the title is meaningful.
- With a screen reader, load or reload a webpage. The title is announced. Make sure it's meaningful.

If the title is missing or doesn't describe the purpose of the page, it's a bug.

![Screenshot of Chrome browser with a red rectangle pointing out the tabs that show the page titles](https://developer.salesforce.com/docs/media/242-browser-tabs-showing-page-titles.png)

## Example bugs

- No `<title>` is provided for the page.
- The `<title>` doesn't describe the topic or purpose of the page. For example, the title is "Placeholder," "Title," or very vague, like "Salesforce."

## Not a bug

No additional requirements.

## Techniques and bug fix recommendations

- Add a descriptive `<title>` for the page.
- Make sure the page's title is descriptive of the page's purpose.

## Bug priority and impact levels

| **Impact level**                   | **Priority** | **Description**                                                                                     |
| ---------------------------------- | ------------ | --------------------------------------------------------------------------------------------------- |
| Accessibility: Difficult to Finish | P2           | The page is missing a `<title>`.                                                                    |
| Accessibility: Limited Impact      | P3           | The page title exists, but is not descriptive or relevant to the page's topic (for example, "Salesforce"). |

## Resources

- Success Criterion: [2.4.2 Page Titled](https://www.w3.org/WAI/WCAG22/Understanding/page-titled.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 2.4.2 Page Titled](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/a/wcag20a/2.4.2/)
