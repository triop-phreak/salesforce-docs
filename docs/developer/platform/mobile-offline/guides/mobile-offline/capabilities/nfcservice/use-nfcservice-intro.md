---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35fb5e400509572d4fb74ab14affe5dd4f6668f778e7b6eb243989d2c384f6dc
title: NFCService User Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/capabilities/nfcservice/use-nfcservice-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/use-nfcservice-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e3b237672ad8bb9aabcab71a1dbe2483fe6c78b91e804a69892f93b0ac7fe25
products:
  - Mobile App
---

# NFCService User Experience

Your component can deliver any user experience you desire, but there’s a common flow for any component that interacts with NFCs.

- User initiates an NFC operation (read, erase, or write).
- OS prompts the user to hold their device near the NFC tag to be interacted with.
- OS provides a success message when the operation completed successfully, or an error message if something went wrong.
