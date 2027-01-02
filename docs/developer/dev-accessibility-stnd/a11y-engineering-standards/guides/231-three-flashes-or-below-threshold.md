---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 733a0530e50f07bd810024d48cd548778b62104b2682d16b3f463383b9d31646
title: 2.3.1 Three Flashes or Below Threshold (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/231-three-flashes-or-below-threshold.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/231-three-flashes-or-below-threshold.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9350b0c16230e8c75ada378cbbb4cf8699c7fa944ae6ed52a227265b00bced3c
---
# 2.3.1 Three Flashes or Below Threshold (A)

Success Criterion (SC) 2.3.1 Three Flashes or Below Threshold protects users with photosensitive seizure disorders from flashing content. In Salesforce, no flashing content is permitted, and any bug under this SC is automatically a P0.

## Benefits

Success Criterion (SC) 2.3.1 Three Flashes or Below Threshold benefits users with photosensitive seizure disorders such as epilepsy. Flashing content can cause direct physical harm to some users in the form of seizures. We must take flashing content very seriously and err on the side of caution. When in doubt, assume it's potentially harmful flashing content.

Any bug under this SC is automatically a P0 because of the possibility of physical harm.

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

"Flashing" refers to flickering or strobing content that takes up 25% or more of the viewing area, flashes or strobes between light and dark (that is, highly contrasting) colors more than 3 times in a second, and can trigger a seizure. Even one second of flashing could trigger a seizure. Providing a method for the user to disable the flash is not an option, because the seizure might happen faster than users could turn off the flash.

WCAG itself permits flashing content **only** if the flash meets particular specific criteria. This is difficult to test because it involves measuring the size of the flashing area, relative luminance/contrast, and frequency of flashing. Up-to-date testing tools are near impossible to find or require paid services. Because of this, and because the potential consequences of flashing are so dangerous, we do not allow for flashing content in Salesforce products.

### Salesforce Accessibility Standards

In Salesforce, no flashing content is permitted. This is the simplest way to meet this requirement, because it doesn't require precise measurement of contrast, flashing area, or frequency of flashing, which is difficult to impossible with free tools available to us. Additionally, because low vision users may resize the page using browser zoom, calculating the flashing area at all supported browser zoom levels would be required.

**note:** Animations do not count as flashing content by default. Animations that do not strobe or flash between high contrast colors (such as celebratory confetti) are permitted.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Testing protocol

Verify there is no flashing or strobing content, including in any videos. If there is no flashing content, it passes this SC. If flashing or strobing content is present, it's a bug. Given the potential for physical harm, it's automatically a P0.

## Example bugs

- Content on the page is flashing. In Salesforce, it's most likely to be an unintended bug, for example an element on the page (such as a modal or tooltip) is triggered repeatedly and unintentionally appears and disappears so quickly it counts as flashing content.

## Not a bug

- Confetti or other celebratory animations don't count as flashing content, as long as they aren't strobing and don't take up 25% or more of the viewing area of the screen.

## Techniques and bug fix recommendations

- Make sure there is no flashing or strobing content on the page or in videos.

## Bug priority and impact levels

| **Impact level** | **Priority** | **Description**                                                                                 |
| ---------------- | ------------ | ----------------------------------------------------------------------------------------------- |
|                  | P0           | Flashing occurs on the page (or in a video) with a frequency greater than 3 flashes per second. |

## Resources

- Success Criterion: [2.3.1 Three Flashes or Below Threshold](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 2.3.1 Three Flashes or Below Threshold](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/2.3.1/2.3.1.a)
