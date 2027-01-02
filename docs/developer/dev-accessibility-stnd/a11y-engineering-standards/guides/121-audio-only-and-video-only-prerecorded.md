---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8820c82c62055173d5bc1c1ca66d7c8e79b835a2f33fe730f6d0fde34beaa1a2
title: 1.2.1 Audio-only and Video-only (Prerecorded) (A)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dev-accessibility-stnd/a11y-engineering-standards/guides/121-audio-only-and-video-only-prerecorded.md
canonical_url: https://developer.salesforce.com/docs/cross-cloud/accessibility-engineering-standards/guide/121-audio-only-and-video-only-prerecorded.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8582de45a90758379e79dd6ed231728e1e93a43d5e8dde5668fc0520d9b74fc6
---
# 1.2.1 Audio-only and Video-only (Prerecorded) (A)

This guide explains Success Criterion (SC) 1.2.1 Audio-only and Video-only (Prerecorded). It covers the requirement that prerecorded audio-only and video-only media have an alternative that presents equivalent information, plus testing steps, example bugs, and fixes.

## Benefits

Success Criterion (SC) 1.2.1 Audio-only and Video-only (Prerecorded) benefits users who have visual or hearing disabilities. The purpose of this SC is to make sure that any prerecorded time-based media that contains only audio or only video has an alternative that presents equivalent information.

## Requirements

**note:** Although WCAG guidelines are applicable to mobile devices and desktop, these requirements and testing steps are mainly aimed at desktop environments.

### WCAG requirements

**Prerecorded audio-only media:** An alternative for time-based audio must be provided. It must present equivalent information to the prerecorded audio-only content.

**Prerecorded video-only media:** An alternative for time-based video (without audio) must be provided, or an audio track is provided that presents equivalent information to the prerecorded video-only content.

**Exception:** When audio-only or video-only content is both of the following, it is exempt from this SC:

1. The audio or video is an accessible media alternative for text
2. The media is clearly labeled as such

### Salesforce Accessibility Standards

No additional requirements.

**note:** Salesforce Accessibility Standards are specific requirements that go beyond the WCAG guidelines, but are required at Salesforce, and bugs get filed against them if not met.

## Best practices

- Place a transcript or a link to the transcript immediately following or adjacent to the media player so it's easy to find.

**note:** Best practices are **strongly recommended** for new designs, features, or user stories, but bugs aren't filed against them.

## Testing protocol

### Audio-only media

1. Identify any prerecorded audio-only media on the page, such as a podcast.
2. Make sure there is a text-based alternative (generally a transcript) for each audio-only media file.
3. Verify that the text alternative or transcript:

   - Is accessible to all users (for example, can be accessed with screen readers)
   - Includes essential dialogue (not paraphrasing)
   - Identifies the speakers
   - Describes essential sound effects

   If none of the above is true, it is a bug.

### Video-only media

**note:** Video-only media with no sound is uncommon.

1. Identify any video-only media (for example, a silent demo).
2. If the video is decorative or repeats information available in text, a text or audio description is not required.
   - If you can take away the video content and still entirely understand the page and everything on it, it is decorative.
3. For informative visual content in the video-only file such as text on the screen, important scene changes, or character expressions, check that one of the following is true:

   - A transcript or other text description provides equivalent information to what is presented visually.
   - A synchronized soundtrack provides equivalent information to what is presented visually.

   If none of the above is true, it is a bug.

## Example bugs

- A podcast is provided without a text-based alternative such as a transcript.
- A silent product demo is provided with no audio track and no equivalent transcript/text description to describe what is happening.

## Not a bug

- If a video is only decorative, such as an animation provided for ambience with no informative content, it is exempt from this SC.

## Techniques and bug fix recommendations

- A transcript is generally the simplest way to make sure audio-only or video-only content is accessible for everyone.
- For decorative animations and videos, make sure they're ignored by assistive technology by adding an empty `alt=""` (for images) or `aria-hidden="true"` (for video files).

## Bug priority and impact levels

| **Impact level**             | **Priority** | **Description**                                                                                                              |
| ---------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------- |
| Accessibility: Task Blocking | P1           | Prerecorded audio-only files do not come with a descriptive text transcript.                                                 |
| Accessibility: Task Blocking | P1           | Prerecorded video-only files (no dialogue) do not come with a text or audio description of what happens on the visual track. |

## Resources

- Success Criterion: [1.2.1 Audio-only and Video-only (Prerecorded)](https://www.w3.org/WAI/WCAG22/Understanding/audio-only-and-video-only-prerecorded.html)
- Deque University (requires login): WCAG 2.2 Conformance Testing Methodology SC [1.2.1 Audio or Video-only (Prerecorded)](https://dequeuniversity.com/class/wcag-conformance/interpreting/wcag/a/1.2.1/)
