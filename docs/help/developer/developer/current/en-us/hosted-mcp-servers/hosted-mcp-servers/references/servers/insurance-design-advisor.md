---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 26f8bdd6fde470d57ed9706cbfa3b242082102d483fd5f7de7cca187a3e26bb2
title: Insurance Design Advisor MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/references/servers/insurance-design-advisor.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/insurance-design-advisor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f680133a8a8a225eee743358d4486e4ba7a30e0fa883f8d1a5a838f65e0d72f
products:
  - Salesforce Platform
---
# Insurance Design Advisor MCP Server

The `platform/insurance-design-advisor` server provides support for design-time validation for Salesforce Insurance products through MCP, so agents can validate product setup, product discovery, attributes, constraint models, pricing configuration, API payloads, user permissions, and related insurance configurations before runtime use. These tools only validate product configuration and don’t update data.

Use this server to:

- Validate an insurance product hierarchy before quoting or rating
- Confirm that a product is discoverable at runtime
- Check that attribute definitions exist and are active
- Verify constraint model setup for products, surcharges, clauses, and underwriting rules
- Validate pricing configuration for a quote or a set of products
- Validate an Insurance Quote or Insurance Product Rating API request payload
- Look up an insurance error code and its resolution steps
- Check whether a user has permissions for a specific insurance operation
- Generate a sample Insurance Product Rating API request payload for a product

## Prerequisites

- **API version:** v68.0 and later
- **External Client App** configured with the `mcp_api` scope
- **Agentforce Vibes** set up and connected to your Salesforce org

To use this MCP server, make sure that Digital Insurance and Insurance Design Advisor are enabled in your org. Users must have access to the insurance configuration they’re validating. If you can’t perform an action in Salesforce, your agent can’t perform it through the MCP server.

For setup instructions, see [Set Up Your Org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guides/setup/setup-overview.md).

## Server URL

Use these server URLs to access the production and sandbox versions of the `insurance-design-advisor` server.

- **Production:** `https://api.salesforce.com/platform/mcp/v1/platform/insurance-design-advisor`
- **Sandbox/Scratch:** `https://api.salesforce.com/platform/mcp/v1/sandbox/platform/insurance-design-advisor`

## Activate the Server

1. From Setup, in the Quick Find box, enter `MCP Servers`, and then select **MCP Servers**.
2. Find **insurance-design-advisor** in the list of servers.
3. Click **Activate**.

## Example Prompts

- “Validate the product hierarchy for product ID 01txx0000006i3DAAQ.”
- “Check product setup for Homeowners Bundle and tell me what’s blocking quoting.”
- “Is Auto Silver discoverable at runtime? Check by product code AUTOSILVER.”
- “Can agents discover the product named Commercial Auto at runtime?”
- “Validate that the Limit and Deductible attribute definitions exist and are active.”
- “Look up attribute definition by code ATTR_LIMIT and confirm it’s active.”
- “Verify the constraint model for this product and its surcharges.”
- “Validate the CML model for these products, including clauses and underwriting rules.”
- “Validate pricing setup for these product IDs before I run a quote.”
- “Validate pricing configuration for quote ID 0Q0xx0000005abcAAA.”
- “Validate this Insurance Product Rating API payload against the expected schema.”
- “Validate this Insurance Quote API request body before I submit it.”
- “Look up error code SF-INS-DSAV-00029 and tell me how to fix it.”
- “What does error code SF-INS-COM-00009 mean, and how do I resolve it?”
- “Does the current user have permission to execute quotes?”
- “Can this user browse the product catalog and create a policy?”
- “Generate a sample rating API input for product ID 01txx0000006i3DAAQ.”
- “Create a sample Insurance Product Rating payload for Auto Silver, including child products and attributes.”

## Available Tools

The `insurance-design-advisor` server provides these tools.

### validateProductModel

Validate product hierarchy setup, such as active status, selling models, price book entries, record types, attributes, and catalog associations for a product and its children.

Inputs and outputs mirror the [Connect REST API at POST /connect/insurance/design-advisor/product-model-validation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_design_advisor_product_model_validation.htm).

**Inputs:**

| Parameter | Type   | Required | Description                                                                                                                                                                                                                                   |
| --------- | ------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| productId | string | Yes      | ID of the root insurance product for which you want to validate the model setup. The API validates this product and all associated products in its hierarchy, including direct children, component groups, and classification-based children. |

**Outputs:** Whether the product hierarchy is valid, per-product validation results for the hierarchy, and any errors or informational messages.

### validateProductDiscovery

Validate that a product is discoverable at runtime by checking price book entries, selling models, pricing procedures, and decision table configurations.

Inputs and outputs mirror the [Connect REST API at POST /connect/insurance/design-advisor/product-discovery-validation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_design_advisor_product_discovery_validation.htm).

**Inputs:**

Specify at least one of `productId`, `productCode`, or `productName`. If none is provided, validation fails with error code `SF-INS-DSAV-00038`.

| Parameter   | Type   | Required                                                   | Description                                                                                                 |
| ----------- | ------ | ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| productId   | string | Yes, when `productCode` and `productName` aren’t specified | Product2 ID of the insurance product to validate for discovery setup.                                       |
| productCode | string | Yes, when `productId` and `productName` aren’t specified   | Product code used to look up the insurance product to validate for discovery setup.                         |
| productName | string | Yes, when `productId` and `productCode` aren’t specified   | Developer name of the product that's used to look up the insurance product to validate for discovery setup. |

**Outputs:** Whether the product is discoverable, including any errors or informational messages.

### validateAttributes

Validate that attribute definitions exist and are active.

Inputs and outputs mirror the [Connect REST API at POST /connect/insurance/design-advisor/attribute-validation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_design_advisor_attribute_validation.htm).

**Inputs:**

For each item in `attributeLookups`, specify at least one of `attributeId`, `attributeCode`, or `attributeName`.

| Parameter           | Type             | Required | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------- | ---------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| attributeLookups    | array of objects | Yes      | Attribute definitions to validate. Each entry identifies one attribute definition by ID, code, or developer name. The API confirms that each definition exists in the org and is active. Results are returned in the same order as this list. Each item is an object with `attributeId` (string), `attributeCode` (string), and `attributeName` (string). Specify at least one of these properties per item. The API resolves each lookup in this order: attribute ID, then attribute code, and then developer name. |
| contextDefinitionId | string           | No       | ID of the context definition. When you specify this ID, dynamic context attributes, such as attributes whose names start with `DYN__INS__`, are resolved against that context definition’s dynamic-attributes catalog before the API looks up AttributeDefinition records.                                                                                                                                                                                                                                           |

For each object in `attributeLookups`:

| Parameter     | Type   | Required                                                       | Description                                                                                                                                                                                                                                                                                                                            |
| ------------- | ------ | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| attributeId   | string | Yes, when `attributeCode` and `attributeName` aren’t specified | ID of the attribute definition record. This identifier takes precedence over `attributeCode` and `attributeName`.                                                                                                                                                                                                                      |
| attributeCode | string | Yes, when `attributeId` and `attributeName` aren’t specified   | Code of the attribute definition, such as Make or Deductible. The API uses this value when `attributeId` doesn’t resolve to an AttributeDefinition record.                                                                                                                                                                             |
| attributeName | string | Yes, when `attributeId` and `attributeCode` aren’t specified   | Developer name of the attribute definition. The API uses this value when neither `attributeId` nor `attributeCode` resolves to an AttributeDefinition record. Matching is case-insensitive. For a dynamic context attribute, when you also specify `contextDefinitionId`, send the attribute’s dictionary name as configured in Setup. |

**Outputs:** Whether all looked-up attributes are valid, per-attribute validation results, and any top-level errors.

### validateCMLModel

Validate that products have an active constraint model and that surcharge, clause, or underwriting rule records have valid rule keys or product paths in the model.

Inputs and outputs mirror the [Connect REST API at POST /connect/insurance/design-advisor/cml-model-validation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_design_advisor_cml_model_validation.htm).

**Inputs:**

| Parameter           | Type             | Required | Description                                                                                                                                                                                                                                                                                                                                            |
| ------------------- | ---------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| productIds          | array of strings | Yes      | List of root product IDs to be validated. For each ID, the API verifies that the product has an active CML model associated with it.                                                                                                                                                                                                                   |
| productSurchargeIds | array of strings | No       | List of product surcharge IDs to validate against the active CML model that’s identified by productIds. For each surcharge, the API checks whether the record exists, and whether every segment of its ProductPath is referenced by the active CML association. Don’t specify this property if you don’t want to validate surcharges for the products. |
| productClauseIds    | array of strings | No       | List of insurance product clause IDs to validate against the active CML model identified by productIds.                                                                                                                                                                                                                                                |
| underwritingRuleIds | array of strings | No       | List of underwriting rule IDs to validate against the active CML model identified by productIds.                                                                                                                                                                                                                                                       |

**Outputs:** Whether the constraint model setup is valid, per-record validation results, and any top-level errors.

### validatePricingSetup

Validate pricing configuration: transaction type resolution, procedure plan existence and effective dates, pricing procedure versions, and the context definition.

Inputs and outputs mirror the [Connect REST API at POST /connect/insurance/design-advisor/pricing-setup-validation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_design_advisor_pricing_setup_validation.htm).

**Inputs:**

Provide at least one of `quoteId`, `transactionType`, or `productIds` for meaningful validation. If none are provided, the API returns `isValid` as `true` with no errors.

| Parameter       | Type             | Required | Description                                                                                                                                |
| --------------- | ---------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| quoteId         | string           | No       | Quote record ID. When provided, the quote’s transaction type and date context are used for quote-level validation.                         |
| transactionType | string           | No       | Transaction type developer name. Used for quote-level validation when quoteId isn’t provided, or to override the quote’s transaction type. |
| productIds      | array of strings | No       | List of Product2 record IDs to validate for product-level procedure plan configuration.                                                    |

**Outputs:** Whether the pricing configuration is valid, plus any errors.

### validateApiRequest

Validate a JSON request payload for the Insurance Quote or Insurance Product Rating API by checking product codes, attributes, instance keys, and required fields.

Inputs and outputs mirror the [Connect REST API at POST /connect/insurance/design-advisor/api-request-validation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_design_advisor_api_request_validation.htm).

**Inputs:**

| Parameter   | Type   | Required | Description                                                                                                                                                                                                              |
| ----------- | ------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| apiPath     | string | Yes      | Path of the insurance Connect API request to validate. Supported values are `insurance/quotes` and `insurance/product-rating`. Requests for unsupported API paths return a valid response with an informational message. |
| requestBody | string | Yes      | Serialized JSON string to validate. The API parses the data and checks product codes, attributes, hierarchy, and instance keys against the org’s product model. The string must be valid JSON.                           |

**Outputs:** Whether the payload is valid, detailed validation findings, and any request-level errors.

### lookupErrorCode

Look up an insurance error code (`SF-INS-<category>-NNNNN`) and return its description and resolution steps.

Inputs and outputs mirror the [Connect REST API at POST /connect/insurance/design-advisor/error-code-lookup](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_design_advisor_error_code_lookup.htm).

**Inputs:**

| Parameter | Type   | Required | Description                                                                                                                                                                    |
| --------- | ------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| errorCode | string | Yes      | The unique alphanumeric insurance error code identifier to look up. Must follow the `SF-INS-<category>-NNNNN` format, for example, `SF-INS-DSAV-00023` and `SF-INS-COM-00009`. |

**Outputs:** The error code, description, cause, resolution instructions, and any request-level errors.

### validateUserPermissions

Check whether the current user has the required permissions for a specific insurance operation; for example, executeQuote, browseCatalog, and createPolicy.

Inputs and outputs mirror the [Connect REST API at POST /connect/insurance/design-advisor/user-permissions-validation](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_design_advisor_user_permissions_validation.htm).

**Inputs:**

| Parameter       | Type   | Required | Description                                                                                                                                                                                                                                                                                                                                                                    |
| --------------- | ------ | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| targetOperation | string | Yes      | Insurance operation to validate against the user’s permission. Valid values are: `executeQuote`, `browseCatalog`, `createQuote`, `rateProduct`, `createPolicy`, `endorsePolicy`, `cancelPolicy`, `reinstatePolicy`, `createSurcharge`, `createUnderwritingRules`, and `createClause`. Unknown or blank values return an invalid result with the list of supported identifiers. |
| userId          | string | No       | ID of the user to check the permission for. If not specified, the API validates permission for the current user.                                                                                                                                                                                                                                                               |

**Outputs:** Whether the user is permitted for the operation, plus remediation instructions when the check fails.

### getRatingInput

Generate a sample Insurance Product Rating API request payload for a product, including its children, attributes, and instance keys. Replace sample values with real data before calling the rating API.

Inputs and outputs mirror the [Connect REST API at POST /connect/insurance/design-advisor/get-rating-input](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_insurance_design_advisor_get_rating_input.htm).

**Inputs:**

| Parameter | Type   | Required | Description                                                                                                                      |
| --------- | ------ | -------- | -------------------------------------------------------------------------------------------------------------------------------- |
| productId | string | Yes      | ID of the product for which you want to generate a sample rating API request. Must be a valid 15- or 18-character Salesforce ID. |

**Outputs:** A sample rating input payload (JSON), any additional details, and any errors.

## See Also

- [Insurance Design Advisor Business APIs](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/insurance_design_advisor_business_api_overview.htm)
