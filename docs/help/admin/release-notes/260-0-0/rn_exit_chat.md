---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0475d3025d0d834affdfedd902e1215751165c5fa0f5f04f43f075f8c8a0cfcd
title: Educate Service Reps About Chat Exit Behavior
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_exit_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_exit_chat.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 859e82e9d9609c7ff1e75d8d683ab9b7aa4f6ced73d457278e8092f9abcb7530
description: Enable confirmation modals to provide Service reps with more information about what happens when they select Leave Chat or End Chat in various scenarios.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Educate Service Reps About Chat Exit Behavior

Enable confirmation modals to provide Service reps with more information about what happens when they select Leave Chat or End Chat in various scenarios.

**Where:** This applies to Enhanced Chat and Enhanced Messaging. [View required editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&type=5&language=en_US).

**Why:** We added confirmation modals to let Service Reps know what happens when they click **End Chat** in the following scenarios:

- Non-conference mode, agent clicks **End Chat**.
- Conference mode, owner clicks **End Chat** for all.
- Conference mode, participant (non-owner) clicks **Leave Chat**.

**How:** In the Lightning App Builder, open the Messaging Session page layout and click the Enhanced Conversation component. Select **Show chat exit confirmation**.

#### See Also

- [_Salesforce Help:_ Add Messaging to the Service Console](https://help.salesforce.com/s/articleView?id=service.livemessage_create_console_app.htm&language=en_US)