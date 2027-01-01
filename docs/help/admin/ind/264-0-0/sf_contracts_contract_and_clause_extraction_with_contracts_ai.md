---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 462d3fabfff37e72444781219b65c0968dbdb62df0bf76d38d93187a0580f64a
title: Contract and Clause Extraction with Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contract_and_clause_extraction_with_contracts_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_and_clause_extraction_with_contracts_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f6879328b50ce8cf0b009df6e420a4f214f5709c928043bfc169003f2ed3769
description: Use generative AI to automate the extraction of contract fields and clauses from PDF documents. Reduce manual data entry errors, track extractions from a unified interface, and improve clause-extraction precision with thumbs-up or thumbs-down feedback.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Contract and Clause Extraction with Contracts AI

Use generative AI to automate the extraction of contract fields and clauses from PDF documents. Reduce manual data entry errors, track extractions from a unified interface, and improve clause-extraction precision with thumbs-up or thumbs-down feedback.

The contract author can map contract reference details, such as account name and contract owner, to Salesforce by accepting the extracted details or modifying the mapping. Additionally, they can specify or modify the contract term, start, and end dates and verify the extracted clauses, making necessary modifications to the clause content. After the contract author is satisfied with the extracted contract details and has made necessary modifications, they can create a Salesforce contract record from the PDF document. Authors with Clause Designer user permissions can add extracted clauses to the clause library. First, the clause is added in the draft state and follows the clause life cycle to be included in the clause library.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_important.png)

Important Generative AI supports PDF files only for extraction.

1. **[Contract Extraction Results](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_extraction_results.htm&release=264.0.0&type=5)**  
    The status of the contract extraction is restricted to five statutes.
2. **[Extract Contract Details and Clauses with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf-contracts_extract_contract_details_and_clauses_with_contracts_ai.htm&release=264.0.0&type=5)**  
    Use Contracts AI to identify and extract contract details and clauses from a PDF. You can initiate multiple extractions simultaneously. The in-app notification shows the success or failure of the contract extraction and when an extracted clause is added to the clause library.
3. **[Review Extracted Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_review_extracted_clause.htm&release=264.0.0&type=5)**  
    Clause designers can directly review the extracted clause content and mark it as reviewed without any modifications. You can edit or delete the extracted clause using the action dropdown next to the clause.
4. **[Redraft Extracted Clause](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_redraft_extracted_clause.htm&release=264.0.0&type=5)**  
    Clause designers can redraft the extracted clause content with generative AI, and then add the updated clause directly to the clause library.
5. **[Create Contract Record](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_record.htm&release=264.0.0&type=5)**  
    After you review the extracted contract details and clauses, create a Salesforce contract record with the extracted contract details. Contract creation deletes the extraction record from the Contract Extraction Results, and the contract data is mapped to the contract fields in Salesforce.
6. **[Limitations of Field Values Extraction Using Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_map_extracted_contract_fields_to_salesforce.htm&release=264.0.0&type=5)**  
    This topic outlines the limitations of the Contracts Extraction feature, detailing various field types and their specific challenges. Each limitation requires specific manual adjustments after extraction to ensure data accuracy and integrity.