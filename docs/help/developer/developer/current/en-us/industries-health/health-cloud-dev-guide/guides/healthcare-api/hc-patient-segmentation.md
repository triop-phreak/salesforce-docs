---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0017161cb6feeeb207126d09d0acc92cdb0427e55c2d2fb4bae2b180aa5e7c2
title: Patient Segmentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-patient-segmentation.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-patient-segmentation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c54f697fc97b8fe7641e8b05ad4a0bbf598552ded80ed452c2a1f9de50ade90f
products:
  - Health
---

# Patient Segmentation

The Patient Segmentation data model helps the Patient Segmentation dashboard generate insights into patient demographics and risk scores based on risk adjustment factors.

-   **[AgeBandHlthRskAdjFctr](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-agebandhlthrskadjfctr.md)**  


    Stores the risk adjustment factor for patients and members based on the age band that they’re a part of and the status of their benefits eligibility. This object is available in API version 61.0 and later.

-   **[CondIntrctnHlthRskAdjFctr](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-condintrctnhlthrskadjfctr.md)**  


    Stores the risk adjustment factor for patients and members based on the set of interacting conditions they are diagnosed with and the status of their benefits eligibility. This object is available in API version 61.0 and later.

-   **[HierCondHlthCodeMapping](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-hiercondhlthcodemapping.md)**  


    Represents how Hierarchical Condition Category (HCC) codes map to condition codes for a specific year. This object is available in API version 61.0 and later.

-   **[HierCondHlthRskAdjFctr](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-hiercondhlthrskadjfctr.md)**  


    Stores the risk adjustment factor for patients and members based on the set of Hierarchical Condition Category (HCC) codes that apply to them and the status of their benefits eligibility. This object is available in API version 61.0 and later.

-   **[PartyProfile](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-partyprofile.md)**  


    Represents additional details related to a patient. This object is available in Health Cloud in API version 61.0 and later.

-   **[PgmBasedHlthRskAdjFctr](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-pgmbasedhlthrskadjfctr.md)**  


    Stores the risk adjustment factor for patients and members based on their eligibility for certain benefits programs. For instance, Medicaid in the US. This object is available in API version 61.0 and later.


