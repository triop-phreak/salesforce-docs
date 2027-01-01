---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab761c94d6666f75216dbb767f3e2d24f33d09f25364c730fe68d87ed1a7bf8f
title: Backing Up Special Objects in Backup & Recover for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_special_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_special_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d770bdbdefd6cbb6ca81e6c1eda8c17b1847d46d38796910fe3cec6c8acdd4b
description: Backup & Recover excludes Knowledge Articles and custom big objects from backups by default. Review how each object type behaves before you add special objects to a backup.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Backing Up Special Objects in Backup & Recover for Salesforce

Backup & Recover excludes Knowledge Articles and custom big objects from backups by default. Review how each object type behaves before you add special objects to a backup.

- Knowledge Articles: Enable Knowledge Articles in Salesforce before you run a backup. Own backs up KnowledgeArticleVersions and their associated \*\_\_kav sObjects. Grant the Authenticated User read permissions on Knowledge Articles.
- Custom big objects: Backup & Recover excludes custom big objects—objects with names matching the pattern \*\_b, such as CustomObject\_b—from backups by default. When you include custom big objects, Backup & Recover backs them up during full backups. Backup & Recover does not support Find, Compare, Restore, and Data Privacy for big objects.
    
    Backup & Recover disables custom big objects by default. Contact support to enable custom big objects.