---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc901f6f0626b6923299bc14aa3bd2040a6674a40707346680a8f3c8f52bf41c
title: Standard Objects for Publications
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/edu-cloud-standard-objects-for-publications.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/edu-cloud-standard-objects-for-publications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56bcb909fb108e3b8dce994d9b60a2a483a98b60fefa0c1ce5fa24754bc5206d
products:
  - Education
---



# Standard Objects for Publications

Use these standard objects to manage publications, their contributors, and their related records. Not every object is available in every org, so check the Special Access Rules of each object.

| Required Editions                                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Education Cloud: Lightning Experience in **Performance**, **Enterprise**, **Developer**, and **Unlimited** editions that have Education Cloud enabled.                                                                                           |
| Life Sciences Cloud: Lightning Experience in **Enterprise** and **Unlimited** editions that have Life Sciences Cloud, the Life Sciences Cloud for Customer Engagement add-on license, and the Life Sciences Customer Engagement managed package. |

- **[Publication](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publication.md)**

  Represents a research publication in any format, such as a journal article, book, conference paper, dataset, patent, or software. Centralizes research outputs, citations, impact metrics, and their relationships to funding sources, projects, and contributors. This object is available in API version 69.0 and later.

- **[PublicationContributor](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationcontributor.md)**

  Represents a junction between a publication and a contributor, capturing authorship details such as the contributor's sequence, role, and affiliation. This object is available in API version 69.0 and later.

- **[PublicationCtrbAffl](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationctrbaffl.md)**

  Represents a junction between a publication contributor and an affiliated organization, capturing the institution or department associated with the contributor for a specific publication. This object is available in API version 69.0 and later.

- **[PublicationGiftCmt](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationgiftcmt.md)**

  Represents a junction between a publication and a gift commitment that contributes to the funding of the underlying research. This object is available in API version 69.0 and later.

- **[PublicationMngEvent](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationmngevent.md)**

  Represents a junction between a publication and a managed event, such as a conference or congress where the work is presented. This object is available in API version 69.0 and later.

- **[PublicationOpportunity](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationopportunity.md)**

  Represents a junction between a publication and an opportunity that funds the research behind the publication, where the opportunity is the funding proposal for that research. This object is available in API version 69.0 and later.

- **[PublicationProduct](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationproduct.md)**

  Represents a junction between a publication and a product or technology that the publication describes or validates, such as a drug, device, or software tool. This object is available in API version 69.0 and later.

- **[PublicationPtnrAgree](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationptnragree.md)**

  Represents a junction between a publication and a partnership agreement that governs the underlying research. This object is available in API version 69.0 and later.

- **[PublicationRsrchStudy](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationrsrchstudy.md)**

  Represents a junction between a publication and a research study. Each publication traces back to all of the studies that generate its data, and each study traces forward to all the publications that report its findings. This object is available in API version 69.0 and later.

- **[PublicationVenue](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-publicationvenue.md)**

  Represents the venue in which a work is officially published. This object is available in API version 69.0 and later.
