---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d972589b42d85c647829fd54fe88dda86130b39b998cf15bba9fd79726877db6
title: 1.4.2 Audio Control (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/142-audio-control.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/142-audio-control.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c4e7dc9e6df0fe50ce500c4626f9286eb2198ee19272018c63bcc48ee1146d3
---
# 1.4.2 Audio Control (A)

Success Criterion (SC) 1.4.2 Audio Control requires a way to pause, stop, or control the volume of audio that plays automatically for more than 3 seconds. This page describes the benefits, requirements, testing steps, example bugs, and fix recommendations.

## Benefits

SC 1.4.2 Audio Control primarily benefits blind screen reader users who rely on the audio output of their screen reader to interact with content online and might not be able to hear the screen reader over other audio. In addition, users with attention deficit disorder might find it difficult to focus if autoplaying sound interrupts them.

## Requirements

**note:** Although WCAG guidelines apply to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

If any audio on a web page plays automatically for more than 3 seconds, either:

- A mechanism is available to pause or stop the audio
- A mechanism is available to control audio volume independently from the overall system volume level

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines. Salesforce requires them, and bugs are filed against them if they aren't met.

## Best practices

- Audio (including video with audio) should not play automatically on page load if the user isn't expecting it.
- If audio plays automatically on a page, the control to stop or mute it should be one of the first interactive elements in the tab order (for example, at the top of the page or by using a skip link), allowing users to find and activate it quickly.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

1. Locate any audio or multimedia (audio and video) content that autoplays on page load.
2. Verify that the audio can easily be stopped, paused, or muted, or that media volume (separate from system volume) is adjustable by keyboard alone. If no such mechanism exists, it's a bug.

## Example bugs

- A product demo video with audio starts playing automatically when a page loads, but there's no way to stop the video or control the volume separately from system volume.

## Not a bug

- If the audio plays for 3 seconds or less and then stops, it isn't a bug.

## Techniques and bug fix recommendations

- Remove autoplaying audio content from the page.
- Add a play/pause control so the user can start and stop the audio. Make sure the control is keyboard accessible.
- Make sure media players have keyboard-accessible controls to stop play or to reduce or mute the volume.

## Bug priority and impact levels

| **Impact level** | **Priority** | **Description** |
| ---------------- | ------------ | --------------- |
| Accessibility: Task Blocking | P1 | There's no mechanism to stop, pause, mute, or adjust volume for audio that automatically plays for more than 3 seconds. |

## Resources

- Success Criterion: [1.4.2 Audio Control](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html)
- Deque University (requires login): [WCAG 2.2 Conformance Testing Methodology SC 1.4.2 Audio Control](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/1.4.2/)
