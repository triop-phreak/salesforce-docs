---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6506a9b9a24d993ebde8f5cd263697c4553072eceaf2ace66a6b8b5a5bbc89ab
title: Life Sciences Cloud Standard Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/invocable-actions/lifesciences-invocable-actions-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lifesciences-invocable-actions-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbe1d2accde18ef668dcc48cfa73fe9d5cf84735e6cf6d55224d88b8483f705e
products:
  - Life Sciences
---

# Life Sciences Cloud Standard Invocable Actions

Use the standard invocable actions available with Life Sciences Cloud to streamline the process of enrolling participants in clinical trials.

-   **[Assign Candidate to Research Study Group Action](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/actions-obj-assign-candidate-to-research-study-group.md)**  


    Assign candidates, enrolled in the clinical trials through randomization to research study comparison groups.

-   **[Build Product Territory Detailed Availability Action](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-build-prod-terr-dtl-availabilities.md)**  


    Build Product Territory Detailed Availability records using existing Product Territory Availability records.

-   **[Clone Activity Plan And Territories Action](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-clone-actvty-plan-territories.md)**  


    Clones Activity Plan records and associates them with specified territories.

-   **[Evaluate Access Action](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-evaluate-access.md)**  


    Evaluates a specified access check (user permission) against the current security context and returns whether the running user has the requested permission.

-   **[Generate Research Study Blocks Action](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/actions-obj-generate-research-study-blocks.md)**  


    Generate research study randomization block records to link each block with a specific research study comparison group by using the randomization process.

-   **[Get Context Data Action](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-get-context-data.md)**  


    Retrieves the context data that is passed as an input to a prompt template that generates a summary of the data.

-   **[Get Life Sciences Configuration Field Names and Values](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-get-ls-config-key-values.md)**  


    Gets key-value pairs of field names and their values for Life Sciences configuration records of a given category.

-   **[Get Qualified Products Action](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-get-qualified-products.md)**  


    Retrieves the PricebookEntry IDs for products that a user is authorized to use for a given account and territories. When `productPurpose` isn’t specified, the action defaults to `Quote`. Allowed purpose values are `Quote`, `Visit`, and `Order`.

-   **[Process Criteria Matching Response](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/actions-obj-process-criteria-matching-response.md)**  


    Parses a GPT-generated JSON response to evaluate each inclusion and exclusion criterion for a given Research Study Candidate, determining whether each criterion is matched or not. This action stores the GPT response in the Care Program Enrollment Evaluation Result entity and computes the number of matched inclusion criteria and exclusion criteria, returning these counts as output.

-   **[Serialize Hierarchical Context Data](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-serialize-hierarchical-context-data.md)**  


    Serializes the hierarchical context data from the Apex `embeddedai__RecordApexRepresentation` records that are passed as input to a prompt template that generates a summary of the data.

-   **[Set Life Sciences Quote Document Defaults Action](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-set-quote-document-defaults.md)**  


    Sets default attributes on document recipients for a specified quote document based on its attached Lightning flexipage layout.

-   **[Share Quote Based on Account Action](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/ls-actions-share-quote-based-on-account.md)**  


    Synchronizes Quote sharing with Account sharing by querying AccountShare records for the specified Quote account ID and upserting the corresponding QuoteShare records.


