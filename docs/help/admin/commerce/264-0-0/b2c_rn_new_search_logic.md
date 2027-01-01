---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1664f09d74ac051422d4c966fc2a600418109b8a270c337f38d0a9023c4a6e82
title: Improve Search Results with Autocorrection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_new_search_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_new_search_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2683aa1813db3605b946d9dc9306084c18ec6a8a2929ba4517698350e90fcd6a
description: Enable search to process configured synonyms when autocorrecting or autocompleting a user’s search phrase. If the original phrase matches the synonym entries, search includes the synonyms. When search autocorrects a phrase, it considers both the original phrase and the autocorrected version. Previously, if a phrase was autocorrected or autocompleted, synonym group matching on the initial search phrase wasn’t considered.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Improve Search Results with Autocorrection

Enable search to process configured synonyms when autocorrecting or autocompleting a user’s search phrase. If the original phrase matches the synonym entries, search includes the synonyms. When search autocorrects a phrase, it considers both the original phrase and the autocorrected version. Previously, if a phrase was autocorrected or autocompleted, synonym group matching on the initial search phrase wasn’t considered.

How: In Business Manager, enable search autocorrect, and add synonym entries for search phrases.