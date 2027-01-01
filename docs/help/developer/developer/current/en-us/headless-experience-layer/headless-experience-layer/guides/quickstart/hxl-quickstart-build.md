---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e8982d42562336492fba55dc1358cbb06d79200ad0967c829067d414cdeb4d3
title: "Quick Start: Build a Widget"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/quickstart/hxl-quickstart-build.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-quickstart-build.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 330e2bef36a6f87116ae92cab15dae21c361f7e7eb33a0bfa0acdce6b7d006c9
products:
  - Salesforce Platform
---
# Quick Start: Build a Widget

Before you create a widget, make sure that you’ve completed the [prerequisites](https://developer.salesforce.com/docs/platform/hxl/prerequisites.md) and created a Salesforce DX (SFDX) project. The quick start creates an account review widget that displays account data with the number of open cases and opportunities. The widget uses HXL components such as [`tile/badge`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/badge.html) and [`tile/container`](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/container.html) to create a visual experience.

![The account review widget shown as a Claude response](https://developer.salesforce.com/media/quickstart-account-review.png '{"class": "image-lg"}')

## Step 1: Create the Widget UI

In your SFDX project, create these widget files in `force-app/main/default/uiWidgets/accountReviewWidget/`.

```bash
force-app/
└── main/
    └── default/
        └── uiWidgets/
            └── accountReviewWidget/
                ├── accountReviewWidget.json
                ├── accountReviewWidget.uiwidget-meta.xml
                └── schema.json
```

To preview this widget locally, right-click any file under `accountReviewWidget` in the VS Code Explorer panel and select **SFDX: Open in Widget Preview**.

### Widget Files

The widget definition file is a required resource in a widget bundle. For file specifications, see [Composition File](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-widget-composition.md).

```
{
  "type": "lightning__agentforceWidget",
  "contentBody": {
    "widgetBody": {
      "definition": "tile/widget",
      "children": [
        {
          "definition": "tile/column",
          "attributes": { "gap": "md" },
          "children": [
            {
              "definition": "tile/container",
              "attributes": { "variant": "info" },
              "children": [
                {
                  "definition": "tile/text",
                  "attributes": {
                    "text": "{!$attrs.accountName}",
                    "variant": "h2"
                  }
                },
                {
                  "definition": "tile/row",
                  "attributes": { "gap": "sm" },
                  "children": [
                    {
                      "definition": "tile/badge",
                      "meta": { "if": "{!$attrs.type <> null && $attrs.type <> ''}" },
                      "attributes": {
                        "label": "{!$attrs.type}",
                        "variant": "primary"
                      }
                    },
                    {
                      "definition": "tile/badge",
                      "meta": { "if": "{!$attrs.industry <> null && $attrs.industry <> ''}" },
                      "attributes": {
                        "label": "{!$attrs.industry}"
                      }
                    }
                  ]
                }
              ]
            },
            {
              "definition": "tile/container",
              "children": [
                {
                  "definition": "tile/column",
                  "attributes": { "gap": "sm" },
                  "children": [
                    {
                      "definition": "tile/row",
                      "attributes": { "gap": "sm" },
                      "children": [
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "Annual Revenue",
                            "variant": "body",
                            "weight": "semibold"
                          }
                        },
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "{!$attrs.annualRevenueDisplay}",
                            "variant": "body"
                          }
                        }
                      ]
                    },
                    {
                      "definition": "tile/row",
                      "attributes": { "gap": "sm" },
                      "children": [
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "Employees",
                            "variant": "body",
                            "weight": "semibold"
                          }
                        },
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "{!$attrs.numberOfEmployees}",
                            "variant": "body"
                          }
                        }
                      ]
                    },
                    {
                      "definition": "tile/row",
                      "attributes": { "gap": "sm" },
                      "children": [
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "Open Opportunities",
                            "variant": "body",
                            "weight": "semibold"
                          }
                        },
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "{!$attrs.openOpportunities}",
                            "variant": "body"
                          }
                        }
                      ]
                    },
                    {
                      "definition": "tile/row",
                      "attributes": { "gap": "sm" },
                      "children": [
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "Open Cases",
                            "variant": "body",
                            "weight": "semibold"
                          }
                        },
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "{!$attrs.openCases}",
                            "variant": "body"
                          }
                        }
                      ]
                    }
                  ]
                }
              ]
            },
            {
              "definition": "tile/container",
              "children": [
                {
                  "definition": "tile/column",
                  "attributes": { "gap": "sm" },
                  "children": [
                    {
                      "definition": "tile/row",
                      "meta": { "if": "{!$attrs.phone <> null && $attrs.phone <> ''}" },
                      "attributes": { "gap": "sm" },
                      "children": [
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "Phone",
                            "variant": "body",
                            "weight": "semibold"
                          }
                        },
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "{!$attrs.phone}",
                            "variant": "body"
                          }
                        }
                      ]
                    },
                    {
                      "definition": "tile/row",
                      "meta": { "if": "{!$attrs.website <> null && $attrs.website <> ''}" },
                      "attributes": { "gap": "sm" },
                      "children": [
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "Website",
                            "variant": "body",
                            "weight": "semibold"
                          }
                        },
                        {
                          "definition": "tile/link",
                          "attributes": {
                            "href": "{!IF(BEGINS($attrs.website, 'http'), $attrs.website, 'https://' & $attrs.website)}",
                            "text": "{!$attrs.website}",
                            "variant": "primary"
                          }
                        }
                      ]
                    },
                    {
                      "definition": "tile/row",
                      "meta": { "if": "{!$attrs.location <> null && $attrs.location <> ''}" },
                      "attributes": { "gap": "sm" },
                      "children": [
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "Location",
                            "variant": "body",
                            "weight": "semibold"
                          }
                        },
                        {
                          "definition": "tile/text",
                          "attributes": {
                            "text": "{!$attrs.location}",
                            "variant": "body"
                          }
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  }
}

```

The widget metadata file is a required resource in a widget bundle that specifies the widget type. For file specifications, see [Widget Configuration File](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-widget-configuration.md).

```
<?xml version="1.0" encoding="UTF-8"?>
<UiWidgetBundle xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Account Review Widget — displays account profile, financials, and open activity counts.</description>
    <masterLabel>Account Review Widget</masterLabel>
    <widgetType>JSON</widgetType>
</UiWidgetBundle>

```

The `schema.json` file is optional and defines the widget's attribute contract. For file specifications, see [Schema File](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-widget-schema.md).

```
{
  "title": "Account Review Widget",
  "description": "Displays an account review summary including profile details, financials, and open activity counts.",
  "type": "object",
  "properties": {
    "attributes": {
      "lightning:type": "lightning__objectType",
      "properties": {
        "accountId": {
          "title": "Account ID",
          "description": "Salesforce Account record ID",
          "lightning:type": "lightning__textType"
        },
        "accountName": {
          "title": "Account Name",
          "description": "Name of the account",
          "lightning:type": "lightning__textType"
        },
        "industry": {
          "title": "Industry",
          "description": "Industry the account operates in",
          "lightning:type": "lightning__textType"
        },
        "type": {
          "title": "Account Type",
          "description": "Account classification (e.g. Customer, Partner)",
          "lightning:type": "lightning__textType"
        },
        "annualRevenue": {
          "title": "Annual Revenue",
          "description": "Annual revenue in USD",
          "lightning:type": "lightning__numberType"
        },
        "annualRevenueDisplay": {
          "title": "Annual Revenue (Formatted)",
          "description": "Annual revenue formatted with currency code",
          "lightning:type": "lightning__textType"
        },
        "location": {
          "title": "Location",
          "description": "Billing city and state as 'City, State'",
          "lightning:type": "lightning__textType"
        },
        "numberOfEmployees": {
          "title": "Number of Employees",
          "description": "Total employee count",
          "lightning:type": "lightning__numberType"
        },
        "website": {
          "title": "Website",
          "description": "Account website URL",
          "lightning:type": "lightning__textType"
        },
        "phone": {
          "title": "Phone",
          "description": "Primary phone number",
          "lightning:type": "lightning__textType"
        },
        "billingCity": {
          "title": "Billing City",
          "description": "City from billing address",
          "lightning:type": "lightning__textType"
        },
        "billingState": {
          "title": "Billing State",
          "description": "State/province from billing address",
          "lightning:type": "lightning__textType"
        },
        "openOpportunities": {
          "title": "Open Opportunities",
          "description": "Count of open opportunities for this account",
          "lightning:type": "lightning__numberType"
        },
        "openCases": {
          "title": "Open Cases",
          "description": "Count of open support cases for this account",
          "lightning:type": "lightning__numberType"
        }
      }
    }
  }
}

```

## Step 2: Create the Lightning Type

A widget is useful only when it's associated with something that produces data, such as an action in Agentforce, or a tool on a custom MCP server. The custom Lightning type is what makes that association possible.

Create the custom Lightning type renderer and schema files in `force-app/main/default/lightningTypes/accountReview`.

```bash
force-app/
└── main/
    └── default/
        └── lightningTypes/
            └── accountReview/
                ├── renderer.json
                └── schema.json
```

### Lightning Type Files

The renderer file maps the Lightning type’s data properties to the widget’s attributes.

```
{
  "renderer": {
    "componentOverrides": {
      "$": {
        "definition": "@widget/c/accountReviewWidget",
        "attributes": {
          "accountId": "{!$attrs.accountId}",
          "accountName": "{!$attrs.accountName}",
          "industry": "{!$attrs.industry}",
          "type": "{!$attrs.type}",
          "annualRevenue": "{!$attrs.annualRevenue}",
          "annualRevenueDisplay": "{!$attrs.annualRevenueDisplay}",
          "location": "{!$attrs.location}",
          "numberOfEmployees": "{!$attrs.numberOfEmployees}",
          "website": "{!$attrs.website}",
          "phone": "{!$attrs.phone}",
          "billingCity": "{!$attrs.billingCity}",
          "billingState": "{!$attrs.billingState}",
          "openOpportunities": "{!$attrs.openOpportunities}",
          "openCases": "{!$attrs.openCases}"
        }
      }
    }
  }
}

```

The custom Lightning type schema file defines the data structure.

```
{
  "title": "Account Review",
  "description": "Invocable-action output for the AccountReview MCP tool",
  "type": "object",
  "lightning:type": "lightning__objectType",
  "unevaluatedProperties": false,
  "lightning:tags": ["mcp"],
  "properties": {
    "accountId": {
      "title": "Account ID",
      "description": "The unique Salesforce record ID of the account.",
      "lightning:type": "lightning__textType"
    },
    "accountName": {
      "title": "Account Name",
      "description": "The name of the account.",
      "lightning:type": "lightning__textType"
    },
    "industry": {
      "title": "Industry",
      "description": "The industry the account operates in.",
      "lightning:type": "lightning__textType"
    },
    "type": {
      "title": "Account Type",
      "description": "The account type, such as Customer or Prospect.",
      "lightning:type": "lightning__textType"
    },
    "annualRevenue": {
      "title": "Annual Revenue",
      "description": "The estimated annual revenue of the account.",
      "lightning:type": "lightning__numberType"
    },
    "annualRevenueDisplay": {
      "title": "Annual Revenue (Formatted)",
      "description": "The annual revenue formatted with currency code and thousands separators.",
      "lightning:type": "lightning__textType"
    },
    "location": {
      "title": "Location",
      "description": "The billing city and state, joined as 'City, State'.",
      "lightning:type": "lightning__textType"
    },
    "numberOfEmployees": {
      "title": "Number of Employees",
      "description": "The number of employees at the account.",
      "lightning:type": "lightning__integerType"
    },
    "website": {
      "title": "Website",
      "description": "The website URL of the account.",
      "lightning:type": "lightning__textType"
    },
    "phone": {
      "title": "Phone",
      "description": "The main phone number of the account.",
      "lightning:type": "lightning__textType"
    },
    "billingCity": {
      "title": "Billing City",
      "description": "The city in the account's billing address.",
      "lightning:type": "lightning__textType"
    },
    "billingState": {
      "title": "Billing State",
      "description": "The state or province in the account's billing address.",
      "lightning:type": "lightning__textType"
    },
    "openOpportunities": {
      "title": "Open Opportunities",
      "description": "The number of open opportunities for the account.",
      "lightning:type": "lightning__integerType"
    },
    "openCases": {
      "title": "Open Cases",
      "description": "The number of open cases for the account.",
      "lightning:type": "lightning__integerType"
    }
  }
}

```

## Step 3: Create the Apex Invocable Action Class

Next, create an Apex class that contains a SOQL query for the Account object. The Apex class returns the results in the shape of the custom Lightning type schema that you defined earlier.

Create the Apex class in `force-app/main/default/classes/`.

```bash
force-app/
└── main/
    └── default/
        └── classes/
            ├── AccountReview.cls
            └── AccountReview.cls-meta.xml
```

### Apex Class

The Apex class queries an account by name and returns its details along with the number of open cases and opportunities.

```
/**
 * Provides the account data for the account review widget. 
 * Returns a summary for each account you request,
 * including key fields plus counts of open opportunities and open cases.
 *
 * The class runs with sharing and uses WITH USER_MODE, so results adhere to
 * the user's record access, object permissions, and field-level security. 
 * If a user can't see an account, the widget returns an empty response.
 */
global with sharing class AccountReview {

    // The MCP tool calls this method. It runs the same number of queries whether you request one account or many.
    @InvocableMethod(label='Get Account Review' description='Returns a review summary for a given Salesforce Account Name')
    global static List<AccountReviewResponse> getAccountReview(List<AccountReviewRequest> requests) {
        List<AccountReviewResponse> responses = new List<AccountReviewResponse>();
        if (requests == null) {
            return responses;
        }

        // Collect the unique account names in lowercase.
        Set<String> names = new Set<String>();
        for (AccountReviewRequest req : requests) {
            if (req != null && String.isNotBlank(req.accountName)) {
                names.add(req.accountName.toLowerCase());
            }
        }

        // Query all matching accounts.
        Map<String, Account> accountsByName = new Map<String, Account>();
        for (Account acc : [
            SELECT Id, Name, Industry, Type,
                   AnnualRevenue, NumberOfEmployees,
                   Website, Phone,
                   BillingCity, BillingState
            FROM Account
            WHERE Name IN :names
            WITH USER_MODE
            ORDER BY CreatedDate ASC, Id ASC
        ]) {
            String key = acc.Name.toLowerCase();
            if (!accountsByName.containsKey(key)) {
                accountsByName.put(key, acc);
            }
        }

        //  Collect the IDs of the accounts found, for the count queries.
        Set<Id> accountIds = new Set<Id>();
        for (Account acc : accountsByName.values()) {
            accountIds.add(acc.Id);
        }

        // Count open opportunities for each account. 
        // Accounts with none aren't included.
        Map<Id, Integer> oppCounts = new Map<Id, Integer>();
        for (AggregateResult ar : [
            SELECT AccountId acctId, COUNT(Id) cnt
            FROM Opportunity
            WHERE AccountId IN :accountIds AND IsClosed = false
            WITH USER_MODE
            GROUP BY AccountId
        ]) {
            oppCounts.put((Id) ar.get('acctId'), (Integer) ar.get('cnt'));
        }

        // Count open cases for each account.
        Map<Id, Integer> caseCounts = new Map<Id, Integer>();
        for (AggregateResult ar : [
            SELECT AccountId acctId, COUNT(Id) cnt
            FROM Case
            WHERE AccountId IN :accountIds AND IsClosed = false
            WITH USER_MODE
            GROUP BY AccountId
        ]) {
            caseCounts.put((Id) ar.get('acctId'), (Integer) ar.get('cnt'));
        }

        // Build one response for each request, in the same order as the requests.
        // Invocable Apex requires this, so a response is added even when no account matches.
        for (AccountReviewRequest req : requests) {
            AccountReviewResponse res = new AccountReviewResponse();
            Account acc = (req == null || req.accountName == null) ? null : accountsByName.get(req.accountName.toLowerCase());

            // When no account matches, or the user can't access it, every field stays null.
            // To detect this case, check whether accountId is null.
            if (acc != null) {
                res.accountId          = acc.Id;
                res.accountName        = acc.Name;
                res.industry           = acc.Industry;
                res.type               = acc.Type;
                res.annualRevenue      = acc.AnnualRevenue;

                // Revenue ready to display, such as "USD 1,500,000", 
                // in the user's default currency.
                // The raw number is in annualRevenue if you prefer your own format.
                res.annualRevenueDisplay = acc.AnnualRevenue == null ? null
                    : UserInfo.getDefaultCurrency() + ' ' + acc.AnnualRevenue.setScale(0).format();

                // Combine city and state as "City, State".
                List<String> locationParts = new List<String>();
                if (String.isNotBlank(acc.BillingCity)) { locationParts.add(acc.BillingCity); }
                if (String.isNotBlank(acc.BillingState)) { locationParts.add(acc.BillingState); }
                res.location = locationParts.isEmpty() ? null : String.join(locationParts, ', ');

                res.numberOfEmployees  = acc.NumberOfEmployees;
                res.website            = acc.Website;
                res.phone              = acc.Phone;
                res.billingCity        = acc.BillingCity;
                res.billingState       = acc.BillingState;

                // An account missing from a count map has no open records, so use 0.
                res.openOpportunities  = oppCounts.containsKey(acc.Id) ? oppCounts.get(acc.Id) : 0;
                res.openCases          = caseCounts.containsKey(acc.Id) ? caseCounts.get(acc.Id) : 0;
            }

            responses.add(res);
        }

        return responses;
    }

    // Represents the MCP tool's input, which is the case-insensitive name of the account to review. 
    global class AccountReviewRequest {
        @InvocableVariable(label='Account Name' required=true)
        public String accountName;
    }

    // The MCP tool's output.
    // All fields are null when no accessible account matches.
    global class AccountReviewResponse {
        @InvocableVariable(label='Account ID')
        public String accountId;

        @InvocableVariable(label='Account Name')
        public String accountName;

        @InvocableVariable(label='Industry')
        public String industry;

        @InvocableVariable(label='Account Type')
        public String type;

        // Revenue as a number, for calculations or your own formatting.
        @InvocableVariable(label='Annual Revenue')
        public Decimal annualRevenue;

        // Revenue as text with the currency code, such as "USD 1,500,000".
        @InvocableVariable(label='Annual Revenue (Formatted)')
        public String annualRevenueDisplay;

        // Billing city and state as "City, State".
        @InvocableVariable(label='Location')
        public String location;

        @InvocableVariable(label='Number of Employees')
        public Integer numberOfEmployees;

        @InvocableVariable(label='Website')
        public String website;

        @InvocableVariable(label='Phone')
        public String phone;

        @InvocableVariable(label='Billing City')
        public String billingCity;

        @InvocableVariable(label='Billing State')
        public String billingState;

        // Opportunities on the account that aren't closed.
        @InvocableVariable(label='Open Opportunities')
        public Integer openOpportunities;

        // Cases on the account that aren't closed.
        @InvocableVariable(label='Open Cases')
        public Integer openCases;
    }
}

```

The metadata file for the Apex class is a required resource that specifies the API version and status of the class.

```
<?xml version="1.0" encoding="UTF-8"?>
<ApexClass xmlns="http://soap.sforce.com/2006/04/metadata">
    <apiVersion>68.0</apiVersion>
    <status>Active</status>
</ApexClass>

```

## Step 4: Create the MCP Server

To use widgets on MCP clients, such as Claude, Slackbot, and ChatGPT, create a custom Salesforce MCP server. You can also update an existing custom MCP server if you have one. See [Create a Custom Salesforce MCP Server](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-mcp-server.md).

For this quick start, an MCP server called `Review Accounts` is shown, with the server URL `https://api.salesforce.com/platform/mcp/v1/d/usa1104hxltestingorg/custom/ReviewAccounts`. Your MCP server will have a similar URL.

When you retrieve the MCP server definition, the file is saved in `force-app/main/default/mcpServerDefinitions`. Here's what `ReviewAccounts.mcpServerDefinition-meta.xml` looks like.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<McpServerDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Queries accounts for the HXL dev guide quick start</description>
    <masterLabel>Review Accounts</masterLabel>
    <tools>
        <toolName>reviewAccounts</toolName>
        <toolTitle>Review Accounts (MCP)</toolTitle>
        <descriptionOverride>Return account details including name, industry, revenue, and contact information for selected account by name via the ReviewAccounts MCP tool.</descriptionOverride>
        <readOnly>true</readOnly>
        <destructive>false</destructive>
        <idempotent>true</idempotent>
        <openWorld>false</openWorld>
        <returnDirect>false</returnDirect>
        <uiResource>accountReviewWidget</uiResource>
        <apiDefinition>
            <apiSource>API_CATALOG</apiSource>
            <apiIdentifier>aa:apex-AccountReview</apiIdentifier>
            <operation>AccountReview</operation>
        </apiDefinition>
    </tools>
    <resources>
        <resourceName>accountReviewWidget</resourceName>
        <resourceUri>ui://widget/lightningType/c__accountReview</resourceUri>
        <resourceTitle>Account Review Widget</resourceTitle>
        <description>Displays account information for review including name, revenue, and contact details</description>
    </resources>
</McpServerDefinition>
```

## Step 5: Deploy the Project

Verify that your SFDX project structure looks like this. Your project can contain other folders and files too.

```bash
force-app/
└── main/
    └── default/
        ├── classes/
        │   ├── AccountReview.cls
        │   └── AccountReview.cls-meta.xml
        ├── lightningTypes/
        │   ├── accountReview/
        │   │   ├── renderer.json
        │   │   └── schema.json
        ├── mcpServerDefinitions/
        │   └── ReviewAccounts.mcpServerDefinition-meta.xml
        └── uiWidgets/
            └── accountReviewWidget/
                ├── accountReviewWidget.json
                ├── accountReviewWidget.uiwidget-meta.xml
                └── schema.json
```

Deploy the project to your org by using this Salesforce CLI command.

```bash
   sf project deploy start
```

Alternatively, deploy only the quick start components by [using a manifest file](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/manifestbuilder.html). Save this manifest as `manifest/package.xml` in your project.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>AccountReview</members>
        <name>ApexClass</name>
    </types>
    <types>
        <members>accountReviewWidget</members>
        <name>UiWidgetBundle</name>
    </types>
    <types>
        <members>accountReview</members>
        <name>LightningTypeBundle</name>
    </types>
    <types>
        <members>ReviewAccounts</members>
        <name>McpServerDefinition</name>
    </types>
    <version>68.0</version>
</Package>
```

Then deploy the manifest.

```bash
sf project deploy start --manifest manifest/package.xml
```

Metadata API resolves the dependencies between components in a single deployment. If you run into errors, deploy the components separately in this order: the Apex class, the widget, the custom Lightning type, and then the MCP server definition.

```bash
sf project deploy start --metadata ApexClass:AccountReview
sf project deploy start --metadata UiWidgetBundle:accountReviewWidget
sf project deploy start --metadata LightningTypeBundle:accountReview
sf project deploy start --metadata McpServerDefinition:ReviewAccounts
```

For more information, see [UiWidgetBundle Metadata Type](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-rich-ui.md#uiwidgetbundle-metadata-type).

## Step 6: Set Up MCP Access in Your Org

Before you connect your Salesforce org through MCP, [prepare your org](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm) and [register your agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm) in the Headless Toolkit App. The Headless Toolkit App helps you manage the third-party agents that connect to your Salesforce org.

When you register a third-party agent, the app sets up an external client app (ECA) for you. You also get Agentic Security, which helps you identify, scope, and review that agent's activity. Registration also gives the agent access to Salesforce tools, such as Salesforce Hosted MCP Servers and Metadata Grounding, that it needs to work in your org.

After you set up your org for MCP access, [connect your MCP client to your org](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-mcp-setup-client.md).

## Step 7: View the Widget

After you configure your MCP client to connect to your org, enter a prompt in the client. For example, you can enter this prompt in Claude.

**Show me the Acme account**

![A prompt that queries a specific account](https://developer.salesforce.com/media/quickstart-claude.png)

## See Also

- [Building Blocks of a Widget](https://developer.salesforce.com/docs/platform/hxl/build-rich-ui/hxl-rich-ui.md#building-blocks-of-a-widget).
