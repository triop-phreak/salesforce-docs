---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13b9a55eab7aab2ab5b180d2485e060600f6b16a60261eeb4e610d173031d748
title: fschousehold Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fschousehold/apex-namespace-fschousehold.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-namespace-fschousehold.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ae1acff97c78f2e8576e9b2fbef8fb8f1c065408bea5bb68f8da86926770557
products:
  - Financial Services
---

# fschousehold Namespace

The `fschousehold` namespace provides classes used in the Financial Goals and Plans FlexCards.

**note:** The fschousehold namespace cannot be used in DML operations.

The following are the classes in the `fschousehold` namespace.

-   **[FSCFinancialAccountService Class](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-class-fschousehold-fscfinancialaccountservice.md)**  


    Use the callable FSCFinancialAccountService class to return `true` if the FinancialAccountMgmtPref permission is enabled in the org.

-   **[FSCGoalService Class](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-class-fschousehold-fscgoalservice.md)**  


    Use the callable FSCGoalService class to return either picklist values of a Financial Goal object or `true` if the user has Create, Edit, or Delete access to the FinancialGoal object.

-   **[FSCHouseholdService Class](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-class-fschousehold-fschouseholdservice.md)**  


    Use the callable FSCHouseholdService class to accept a Person Account ID corresponding to a member of a Household and return the other Household members.

-   **[FSCPlansAndGoalsUtil Class](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-class-fschousehold-fscplansandgoalsutil.md)**  


    The FSCPlansAndGoalsUtil class provides utilities to the other Apex classes in the `fschousehold` namespace.

-   **[FSCPlanService Class](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-class-fschousehold-fscplanservice.md)**  


    Use the callable FSCPlanService class to return picklist values of a Financial Plan object.

-   **[RetrievalSummaryDataRefresh Class](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-class-fschousehold-retrievalsummarydatarefresh.md)**  


    Use the callable RetrievalSummaryDataRefresh wrapper class to refresh retrieval summary definition associated rollups.


