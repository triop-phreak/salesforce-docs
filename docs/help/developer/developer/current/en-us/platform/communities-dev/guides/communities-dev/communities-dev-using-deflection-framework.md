---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1d66707cbfa50319dd826858929cabe6d7e7865d5e668add7a5a3f292597faf
title: "Report on Deflections: The Deflection Signals Framework"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-using-deflection-framework.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-using-deflection-framework.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da624ce5b052c818e6bac32ccb74ee8260e5173dfb5ebefdb95632d75c5a685c
products:
  - Experiences
---

# Report on Deflections: The Deflection Signals Framework

A `lightningcommunity:deflectionSignal` event is fired when a user initiates a case then views a deflection item that addresses their issue and causes them to abandon the case.

For example, let’s say a user is filling out a form to create a customer case, and then sees a useful article on the page. After clicking the article, the user finds it helpful and decides that creating a case is unnecessary. A `lightningcommunity:deflectionSignal` event is then fired. The event includes information about the user’s interaction with the article. The user’s action is reported as a successful deflection because the user didn’t create a case.

You can report on these events through custom report types with the target object Community Case Deflection Metrics. The signal appears in reports as either a Successful Deflection, Failed Deflection, or Potential Deflection.

**note:** Only those `lightningcommunity:deflectionSignal` events that are triggered by authenticated users are reported.

-   **[Case Create Deflection Signal](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-case-create-deflection.md)**  


    The `lightningcommunity:deflectionSignal` event is fired in an Aura site when a user is deflected away from creating a customer case. After a user views an article or discussion, they’re asked if the interaction was helpful, and whether they want to abandon their case.


**See Also**  


-   [Case Create Deflection Signal](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-case-create-deflection.md)

