---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3679c5c4f7336f675751d6f189c87342ac4ff832bfd85c89b31fbb6db7d7b817
title: Work.com Command Center Licensing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wdc-cc-licensing.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wdc-cc-licensing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd753e2566643d24956e44ac57934a74a8b4643cfc188f15d95258335ca61b80
products:
  - Work.com
---

# Work.com Command Center Licensing

Design your solution with Salesforce platform and Work.com end-user license requirements in mind.

Your solution’s users are also Workplace Command Center users. Every Command Center user must have one Lightning Platform Starter (LPS) or core CRM user license. LPS and CRM licenses are required to access Salesforce features in general.

To access the Work.com data model, users must also have a Workplace Command Center add-on license installed in their org. Without it, the org admin can’t assign the Workplace Command Center PSL to users.

Based on your solution’s features, there can be additional user licenses requirements. For example, Work.com Command Center doesn’t ship with CRM Analytics or Tableau licenses. Solutions that embed CRM Analytics or Tableau components are only available to customers who purchase CRMA or Tableau licenses. However, Tableau licenses aren’t required to access the public world-wide health visualization.

