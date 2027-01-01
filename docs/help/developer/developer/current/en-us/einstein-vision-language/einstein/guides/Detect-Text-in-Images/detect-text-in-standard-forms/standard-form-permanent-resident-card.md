---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75e5b8eb3bafd79ca4a738739651678c7c51507eaa7785505d383b1362bdf615
title: Permanent Resident Card
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/einstein-vision-language/einstein/guides/Detect-Text-in-Images/detect-text-in-standard-forms/standard-form-permanent-resident-card.md
canonical_url: https://developer.salesforce.com/docs/analytics/einstein-vision-language/guide/standard-form-permanent-resident-card.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c9c5e477803c6fd0b9f178803d782d799a784940bc0189c66a1e94394f97959
products:
  - Salesforce Platform
---

# Permanent Resident Card

This table lists the entities returned by the OCR model for a permanent resident card. Supports cards only from the United States, including Washington, DC.

| Entity name       | Form key         |
| ----------------- | ---------------- |
| `date_of_birth`   | Date of Birth    |
| `expiration_date` | Card Expires     |
| `first_name`      | Given Name       |
| `gender`          | Sex              |
| `last_name`       | Surname          |
| `number`          | USCIS#           |
| `place_of_birth`  | Country of Birth |
| `resident_since`  | Resident Since   |
| `class`           | Category         |
