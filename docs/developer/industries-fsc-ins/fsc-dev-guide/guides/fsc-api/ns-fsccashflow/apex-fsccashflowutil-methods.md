---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1d29d2d112f9ae7da070a09851b99bbe1d880cfd4e0931998a17f7514a063e7
title: FSCCashFlowUtil Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fsccashflow/apex-fsccashflowutil-methods.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflowutil-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a2401ab926226a22cd8c84692df4ab52b7d633087e74893109c5f151967aa3b
products:
  - Financial Services
---

# FSCCashFlowUtil Methods

The `FSCCashFlowUtil` has these methods.

-   **[GetPartyIncomeFrequencyLabel](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-getpartyincomefrequencylabel.md)**  


    Returns the picklist values for the party income frequency field on the party income entity.

-   **[GetPartyIncomeTypeLabel](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-getpartyincometypelabel.md)**  


    Returns the picklist values for the party income type field on the party income entity.

-   **[GetPartyIncomeStatusLabel](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-getpartyincomestatuslabel.md)**  


    Returns the picklist values for the party income status field on the party income entity.

-   **[CalculateIncomeExpenseSummary](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-calculateincomeexpensesummary.md)**  


    Calculates the monthly income, total income, average monthly income, monthly expense, total expense, average monthly expense from a list of income and expenses provided.

-   **[GetPartyExpenseFrequencyLabel](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-getpartyexpensefrequencylabel.md)**  


    Returns the picklist values for the party expense frequency field on the party expense entity.

-   **[GetPartyExpenseTypeLabel](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-getpartyexpensetypelabel.md)**  


    Returns the picklist values for the party expense type field on the party expense entity.

-   **[GetPartyExpenseStatusLabel](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-getpartyexpensestatuslabel.md)**  


    Returns the picklist values for the party expense status field on the party expense entity.

-   **[PerformIncomeValidation](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-performincomevalidation.md)**  


    Performs validations on Party Income records. Ensure that the start date is not earlier than the end date.

-   **[PerformExpenseValidation](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-performexpensevalidation.md)**  


    Performs validations on Party Income records.

-   **[GetDurationDateRange](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-getdurationdaterange.md)**  


    Returns the start and end date given a duration.For example, if you input the number 3 on the date 10/29/2024, it will return a start date of 7/1/2024 and an end date of 10/1/2024.

-   **[HandleUpsertError](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-handleupserterror.md)**  


    Helper method that constructs the error response for upsert of a partyIncome or partyExpense record.

-   **[CheckReadAccess](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-checkreadaccess.md)**  


    Checks for read access on the partyIncome and partyExpense entities.

-   **[CheckCrudOnIncome](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-checkcrudonincome.md)**  


    Checks create, update and delete access on partyIncome entity.

-   **[CheckCrudOnExpense](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fsccashflow-checkcrudonexpense.md)**  


    Checks create, update and delete access on partyExpense entity.


