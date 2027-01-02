---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57494b12f793108b7e0aeac107ead69681a6b0b3e2d6730a25b5154585a3bf75
title: id_verification Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/apex-reference/ns-id-verification/apex-namespace-id-verification.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/apex-namespace-id-verification.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49e354254c0ee1f9788daa8d96a829b4ccbb3d2255fab65985d6ac064205d889
products:
  - Health
---

# id_verification Namespace

The `id_verification` namespace provides an interface and classes for Health Cloud to verify the caller’s identity.

For example, the call center agent can ask the person to confirm their social security number, birth date, insurance details, or driver’s license number.

The person contacting the call center could be a patient, a parent or guardian if the patient’s a minor, the authorized representative of a patient, or a provider. No matter who the caller is, if they want sensitive information, an agent must verify the caller’s identity first. If the inquiry concerns information in the public domain (for example, the location of a hospital), then verification isn’t required.

The following are the classes in the `id_verification` namespace.

-   **[FieldValue Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/fieldvalue/apex-class-id-verification-fieldvalue.md#fieldvalue-class)**  


    Contains a key-value pair represented by the developer name and value of the field. The key-value pair is used for both search results and verification.

-   **[IdentityVerificationExt Interface](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/identityverificationext/apex-interface-id-verification-identityverificationext.md#identityverificationext-interface)**  


    The `IdentityVerificationExt` interface enables you to verify a caller’s identity.

-   **[ProcessDefinition Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/processdefinition/apex-class-id-verification-processdefinition.md#processdefinition-class)**  


    Contains the verification process definition, including the list of process details.

-   **[ProcessDetail Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/processdetail/apex-class-id-verification-processdetail.md#processdetail-class)**  


    Contains the verification process details.

-   **[SearchFilter Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/searchfilter/apex-class-id-verification-searchfilter.md#searchfilter-class)**  


    Contains data filters that is applied in object-based search.

-   **[SearchFilters Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/searchfilters/apex-class-id-verification-searchfilters.md#searchfilters-class)**  


    Contains a list of data filters to be applied for object-based search.

-   **[SearchRequest Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/searchrequest/apex-class-id-verification-searchrequest.md#searchrequest-class)**  


    Contains information about the search request data. The search request represents search filters for object-based search, search terms for text-based search, and the verification context that includes the process definition, process details, and process fields.

-   **[SearchResult Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/searchresult/apex-class-id-verification-searchresult.md#searchresult-class)**  


    Contains the contract of search results in tabular format for either the object-based or text-based search.

-   **[SearchResultHeader Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/searchresultheader/apex-class-id-verification-searchresultheader.md#searchresultheader-class)**  


    Contains information about the search result header field list. This list represents the metadata information of the columns that are part of the search result.

-   **[SearchResultRow Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/searchresultrow/apex-class-id-verification-searchresultrow.md#searchresultrow-class)**  


    Contains information about the search result row field list. This list represents the column values for a specific row that are part of the search result.

-   **[SelectedSearchResult Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/selectedsearchresult/apex-class-id-verification-selectedsearchresult.md#selectedsearchresult-class)**  


    Contains the details of the record that has been selected for verification.

-   **[SelectedVerifiedResult Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/selectedverifiedresult/apex-class-id-verification-selectedverifiedresult.md#selectedverifiedresult-class)**  


    Contains information about the verified object that is used for the secondary search.

-   **[VerificationContext Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/verificationcontext/apex-class-id-verification-verificationcontext.md#verificationcontext-class)**  


    Contains information about the verification context, including the process definition, selected search result, selected verified result, and verified result.

-   **[VerificationProcessField Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/verificationprocessfield/apex-class-id-verification-verificationprocessfield.md#verificationprocessfield-class)**  


    Contains details of the fields used for both search and the verification process.

-   **[VerificationProcessFieldList Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/verificationprocessfieldlist/apex-class-id-verification-verificationprocessfieldlist.md#verificationprocessfieldlist-class)**  


    Contains information about the list of fields used for both search and the verification process.

-   **[VerifiedDetails Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/verifieddetails/apex-class-id-verification-verifieddetails.md#verifieddetails-class)**  


    Contains details about the verified object that is used for secondary search, including the process that’s used to verify the search object.

-   **[VerifiedResult Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/verifiedresult/apex-class-id-verification-verifiedresult.md#verifiedresult-class)**  


    Contains information about the verification result that includes the required verifiers and optional verifiers and the verification status.

-   **[Verifier Class](https://developer.salesforce.com/docs/industries/apex-reference/ns-id-verification/verifier/apex-class-id-verification-verifier.md#verifier-class)**  


    Contains a list of input representations for verifier fields, including the optional and required fields.


