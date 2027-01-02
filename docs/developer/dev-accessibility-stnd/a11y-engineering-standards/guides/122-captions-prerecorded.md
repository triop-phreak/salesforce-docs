---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2cfd0f9d8ef09b59ba721e76a86be7c3fbfe82f5f29b67755b60078b5b77e17
title: 1.2.2 Captions (Prerecorded) (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/122-captions-prerecorded.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/122-captions-prerecorded.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59ac78fdd661e3dabb551d67e4ce5b37b73b5b8bd79b2324230432ab7fdfff24
---
# 1.2.2 Captions (Prerecorded) (A)

This guide explains Success Criterion (SC) 1.2.2 Captions (Prerecorded). It covers the requirement that prerecorded video with audio have synchronized captions, plus testing steps, example bugs, and fixes.

## Benefits

Success Criterion (SC) 1.2.2 Captions (Prerecorded) primarily benefits users with hearing disabilities when watching prerecorded videos with audio content. Users who cannot hear will benefit from captions that are synchronized with the audio content.

This SC deals with prerecorded video. For live video, see [1.2.4 Captions (Live)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/124-captions-live.md).

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

**note:** This SC's requirements are nearly identical to [1.2.4 Captions (Live)](https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/124-captions-live.md). Be careful when filing bugs to put prerecorded video caption bugs under this SC.

Synchronized captions are provided for all prerecorded audio content in synchronized media (that is, media with audio synchronized to the video).

Captions must provide an experience that is equivalent to that of the audio track. This means:

1. Captions must be synchronized with the audio content.
2. Speakers must be identified in the captions if it is not obvious who is speaking.
3. Important or meaningful music and sound effects must be identified when necessary to understand the content.

**Exception:** When synchronized media content is both of the following, it is exempt from this SC:

1. The content is a media alternative for text
2. The content is clearly labeled as such

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Testing protocol

1. Identify any prerecorded video with audio.
2. Determine whether there is a way to enable captions.
3. Verify that the captions provide an equivalent experience to the audio by making sure:

   - Captions are synchronized with the audio content.
   - Speakers are identified in the captions.
   - Important or meaningful music and sound effects are identified when necessary to understand the content.

   If captions do not meet these requirements, it is a bug.

## Example bugs

- A prerecorded video is available without synchronized captions that match the audio.

## Not a bug

- The captions need to be synchronized with the audio content and **in the same viewport**, but don't necessarily have to be overlaid at the bottom of the video.
  - For example, if there is a scrolling transcript in a panel directly to the right or left of the video that is also synchronized with the audio of the video, this is sufficient because the user can consume both video and captions at the same time.

## Techniques and bug fix recommendations

- Make sure there are synchronized captions available **in the same viewport as the video** for all media with video and audio.

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                                                                                    |
| ---------------------------- | ------------ | ------------------------------------------------------------------------------------------------------------------ |
| Accessibility: Task Blocking | P1           | Prerecorded multimedia files (video with audio files) lack or contain inadequate text-based synchronized captions. |

## Resources

- [W3C: Captions/Subtitles](https://www.w3.org/WAI/media/av/captions/)
- Success Criterion: [1.2.2 Captions (Prerecorded)](https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html)
- Deque University (requires login): WCAG 2.2 Conformance Testing Methodology [SC 1.2.2 - Captions (Prerecorded)](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/1.2.2/)
