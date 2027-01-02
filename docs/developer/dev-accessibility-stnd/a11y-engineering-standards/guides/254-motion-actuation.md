---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95acc1299a326d86092f1e1f9c7019018c0d6bc951c83dc3ce7117bbaad3210e
title: 2.5.4 Motion Actuation (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/254-motion-actuation.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/254-motion-actuation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e47a07521717353c80d3d614694e62914ca2d124d295bda007048fa1f47f8188
---
# 2.5.4 Motion Actuation (A)

Success Criterion (SC) 2.5.4 Motion Actuation covers functionality that is operated by device motion or user motion. That functionality must also be operable through UI components, and responding to motion must be able to be disabled.

## Benefits

SC 2.5.4 Motion Actuation benefits users who may not be able to use device functionality that relies on movement of the device or a body part. For example, a user with motor disabilities may not be able to use functionality on a mobile phone such as "Shake to undo," while a user with tremors may activate it accidentally.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

Functionality that can be operated by device motion or user motion can also be operated by UI components, and responding to the motion can be disabled to prevent accidental activation.

Exceptions include when:

- The motion is used to operate functionality through an accessibility-supported interface (such as eye-tracking assistive technology used by quadriplegic users)
- The motion is essential for the function and doing so would invalidate the activity (such as a video game that relies on hand movements)

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

Functionality that requires motion is extremely rare at Salesforce. You only need to test for it if you are specifically aware of motion-activated functionality in the product you are testing. Check with the product team if you are unsure.

Use a mobile device for testing, such as a tablet or smartphone.

1. Identify any functionality that can be triggered by device motion (such as shaking or tilting the device) or user motion detected by a device.
2. For functionality that can be triggered by motion, verify that:
   - Motion actuation can be disabled. If it cannot be disabled, it is a bug.
   - The functionality can be operated without using motion. If there is no alternative UI method, it is a bug.

## Example bugs

- There is motion-related functionality that cannot be disabled and has no alternative way in the UI of activating it.

## Not a bug

- User movement through space recorded by geolocation sensors or beacons is exempt from this SC.
- Events recorded by the device that are not intentional gestures by the user (such as tracking the number of steps walked throughout the day) are exempt.

## Techniques and bug fix recommendations

- Make sure functionality that relies on device or user motion can be disabled so it is not accidentally activated.
- Make sure functionality that relies on device or user motion has an alternative way of accessing it in the UI.

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                                                                                                                        |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Accessibility: Task Blocking | P1           | Functionality exists that relies on device or user motion, but no way is provided to disable it from accidental activation.                            |
| Accessibility: Task Blocking | P1           | Functionality exists that relies on device or user motion, but there is no alternative accessible way to use that functionality (such as a UI button). |

## Resources

- Success Criterion: [2.5.4 Motion Actuation](https://www.w3.org/WAI/WCAG22/Understanding/motion-actuation.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 2.5.4 Motion Actuation](https://dequeuniversity.com/class/wcag-2.2-conformance/wcag/a/wcag21a/2.5.4/)
