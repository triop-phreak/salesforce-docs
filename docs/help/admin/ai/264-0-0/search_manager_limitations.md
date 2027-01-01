---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0c1465fb61fca760fb2542cc189d6a10eba3d125070f74fbc7172622ca47216
title: Search Manager Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/search_manager_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.search_manager_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7188c12adfa8b89da5c749fa0513e7fdb0b680e79fcbe10a800843d836d747f6
description: Keep some considerations in mind when using Search Manager.
products:
  - Cross Cloud
release: "264"
---
# Search Manager Considerations

Keep some considerations in mind when using Search Manager.

Salesforce admins can track all searchable objects and the search status of each field in each object. When finding what is searchable, keep these limitations in mind.

 
| Field: | Searchable In: |
| --- | --- |
| Account Name | Only searchable under the **Contact** and **Opportunity** object |
| Content Owner | Only searchable under the **Content Version** object |
| Topic and File | Searchable under the **Knowledge** object, but these fields don’t appear on the Search Manager page. |

- Search Manager configurations require Einstein Search to be enabled. By default, Einstein Search is enabled in all Salesforce Orgs. If you disable Einstein Search, select **Actionable Instant Results** in Einstein Search Setup to enable it.
- When you exclude an object from Search Manager, you don’t get results for questions and answers and most recently used records. Natural Language Search (NLS) isn't affected by this exclusion.
- You can select up to 40 searchable objects per search configuration in an LWR site.
- You can configure the Person Account object with an Account configuration, but you can’t configure fields that are specific to Person Accounts such as Email. Contact configurations don’t affect Person Accounts.
- Search Manager doesn’t support external objects.
- For instant results, Search Manager can’t add fields as searchable if they aren’t searchable by default. For example, if you define a picklist field as searchable in Search Manager, it still isn’t searchable in instant results.