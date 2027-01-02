---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ded08f7cba3caaa01ba7f488487561056de476c6315d2fd782ef38fda57c8449
title: Table Constraints
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/constraint-modeling-language/cml-table-constraints.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/cml-table-constraints.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72fc70a828c9870ba31f32e9b7213a1758bba1380c1bc960d03f2a8845ed09f8
products:
  - Revenue Cloud
---

# Table Constraints

The table constraint in Constraint Modeling Language (CML) is used to define a set of valid combinations of values for two or more attributes. These combinations are specified in rows within the constraint definition.

The table constraint has this syntax:



```nolang
table(variable, …, variable, {value, .. value}, …, {value, …, value});
```

Each row inside {} defines a valid combination of values.

## Example: Table Constraint

In this example:

- Variables: The attributes `Voltage` and `DutyRating` are listed as the columns for the table.
- Table Rows: Each row defined within the curly braces ({}) specifies a valid combination. For instance, `{"7976/13800", "Continuous Power (COP)"}` is a valid pairing.
- Enforcement: If a user attempts to select a high voltage (`"7976/13800"`) while choosing a Prime Power rating (`"Prime Power (PRP)"`), the table constraint is violated, and the engine displays the error message: "Selected Voltage is not compatible with the required Duty Rating."



```nolang
// --- Component Types ---
type GeneratorSet {
// 1. Attributes whose values must align according to the table
string Voltage = ["220/380", "277/480", "7976/13800"];
string DutyRating = ["Prime Power (PRP)", "Continuous Power (COP)", "Emergency Standby Power (ESP)"];
// 2. Table Constraint
// Defines valid combinations where Voltage and DutyRating are mutually dependent.
constraint validOperationalModes(
table(
Voltage,
DutyRating,
{"220/380", "Prime Power (PRP)"},
{"220/380", "Continuous Power (COP)"},
{"220/380", "Emergency Standby Power (ESP)"},
{"277/480", "Prime Power (PRP)"},
{"277/480", "Emergency Standby Power (ESP)"},
{"7976/13800", "Continuous Power (COP)"}
),
"Selected Voltage is not compatible with the required Duty Rating."
);
}
```

## Import Data from a Salesforce Object to Populate a Table Constraint

Import data from a standard or custom Salesforce object to use in a table constraint in a constraint model. The imported data populates the columns and rows in the table constraint in CML, and saves you the step of manually entering the data.

To import data from a Salesforce object, first assign Read, Create, Edit, and Delete permissions for the object to the Constraint Rules Engine Licenseless permission set. See [Import Data from Salesforce Objects to Use in Constraint Models](https://help.salesforce.com/s/articleView?id=ind.product_configurator_import_object_data.htm) in Salesforce Help.

In CML, use the SalesforceTable keyword and the syntax shown here to import data from a Salesforce object. This example uses the `GeneratorSet` type to constrain the calculated running capacity (`gc_runningKw`) based on a user's selection of the nominal output (`Nominal_Power_Output`), referencing an external Salesforce custom object named PowerCst\_\_c.

## Example: Imported Table Constraint



```nolang
type GeneratorSet {
// 1. Attribute storing the user-selected power output (String)
string Nominal_Power_Output = ["100 kW", "300 kW", "500 kW", "700 kW"];
// 2. Attribute storing the resulting Running kW (Decimal, calculated)
@(configurable = false, defaultValue = "0")
decimal(2) gc_runningKw;
// Constraint ensures the pairing of Nominal_Power_Output and gc_runningKw is found in the imported Salesforce table.
constraint(
table(
Nominal_Power_Output, gc_runningKw,
SalesforceTable("PowerCst__c","Nominal__c,Running__c")
)
);
}
```

## Explanation of the Imported Table

The table constraint ensures that the selected values for `Nominal_Power_Output` and `gc_runningKw` must form one of the valid combinations defined in the external source.

- Table (`Nominal_Power_Output`, `gc_runningKw`, ...): These are the CML attributes whose values must correlate. They define the columns of the required combination table.
- Salesforce Table ("`PowerCst__c", "Nominal__c,Running__c`"): This function keyword directs the constraint engine to import data from the Salesforce custom object PowerCst\_\_c.
- Field Mapping: The fields specified ("`Nominal__c,Running__c`") define the columns in the Salesforce object that correspond to the CML attributes listed in the table function. Nominal**c maps to `Nominal_Power_Output`, and Running**c maps to `gc_runningKw`.

## Filter Imported Salesforce Object Data

To load only selected records from a Salesforce object, add a Salesforce Object Query Language (SOQL) filter as the third parameter of `SalesforceTable`. By default, `SalesforceTable` loads all records from the object. The fields that you list in `SalesforceTable` must match the CML table variables in number and order.

### Syntax



```nolang
SalesforceTable("OBJECT_API_NAME", "FIELD_1,FIELD_2", "FILTER")
```

The parameters are the object API name, the comma-separated field names, and the optional SOQL filter. The filter contains the conditions that follow `WHERE` in a SOQL query.

Follow these rules when you write the filter:

- Enter only the conditions, without the `WHERE` keyword.
- Enter Boolean values without quotes, for example, `Active__c = true`.
- Enclose string values in single quotes, for example, `Status__c = 'Active'`.
- To combine conditions, use `AND`, `OR`, and parentheses.

### Example: Imported Table Constraint with a Filter

This example imports only the active records from `PowerCst__c`. Pay attention to the third parameter of `SalesforceTable`, which limits the imported rows to records where `Active__c` is `true`.



```nolang
type GeneratorSet {
string Nominal_Power_Output =
["100 kW", "300 kW", "500 kW", "700 kW"];

@(configurable = false, defaultValue = "0")
decimal(2) gc_runningKw;

constraint(
table(
Nominal_Power_Output,
gc_runningKw,
SalesforceTable(
"PowerCst__c",
"Nominal__c,Running__c",
"Active__c = true"
)
)
);
}
```

To add more conditions, extend the filter string with `AND` or `OR`, for example, `"Active__c = true AND (Status__c = 'Approved' OR Status__c = 'Pilot')"`.

## Use External Variable Values in Table Constraints

To use runtime data from the sales transaction header in a table constraint, copy the external variable value into a local variable and use the local variable as a table column. You can't use an external variable directly as a column in a table constraint. The model activates without errors, but the constraint engine can't match the external variable value to the table rows and displays the message "We couldn't find a solution with the last user selection for the rule..." at runtime.

### Example: Use an External Variable Value in a Table Constraint

In this example, the external variable `customerId` gets its value from a custom field on the sales transaction header. The `queryCustomerId` local variable copies that value, and the table constraint uses the local variable as a column.



```nolang
// External variable mapped to a sales transaction header field
@(contextPath = "SalesTransaction.CustomerId__c")
extern string customerId = "";

type MyProduct : LineItem {
    // Local variable that copies the external variable value
    string queryCustomerId = customerId;
    string customerOEM;

    boolean hasCustomer = queryCustomerId != "";

    // Table constraint uses the local variable, not the external variable
    constraint(
        hasCustomer -> table(
            queryCustomerId,
            customerOEM,
            SalesforceTable("VariantTableRow__c", "Col_1__c,Col_2__c")
        )
    );
}
```

- Local variable: `queryCustomerId` holds the value of `customerId` so the constraint engine can evaluate it in the table constraint.
- Condition: `hasCustomer` applies the table constraint only when the sales transaction has a customer ID.
