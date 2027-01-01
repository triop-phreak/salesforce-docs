---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f18ab024ce1971b2ed8a32ab1261d1e43436fd3f5ee2d14f9229f2b23569b5de
title: Datasource Contract Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_datasource_contract_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_datasource_contract_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c0c24e09a3b413972c5129e283953a2f7e791c0b3db0f85482f57a30c2b9590
description: Use the various elements that constitute a datasource contract to define a datasource.
products:
  - Consumer Goods
release: "264"
---
# Datasource Contract Definition

Use the various elements that constitute a datasource contract to define a datasource.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The `DataSource` element is the top-level element of a datasource contract.

```
<DataSource name="DsBoVisit" businessObjectClass="BoVisit" external="false" editableEntity="Visit" backendSystem="sf" schemaVersion="2.0">
```

The table lists the supported attributes in the DataSource element.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32036e68">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32036e71">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32036e74">Value or Pattern</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32036e77">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e68 ">name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e71 ">Unique name of the datasource.</td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e74 ">Literal</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e77 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e68 ">businessObjectClass</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e71 ">Name of the assigned business object.</td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e74 ">Literal</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e77 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e68 ">external</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e71 ">
            <p>Indicates whether the datasource contract uses an external datasource. Default value is
              True, which means that the datasource contract was written by using the external format, also
              known as the old or manual format.</p>
            <p style="margin-bottom:0;">External data sources provide Javascript methods to
              build the Select, Update, Insert, or Delete statements.</p>
          </td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e74 ">Boolean</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e77 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e68 ">editableEntity</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e71 ">Name of the editable entity or table.</td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e74 ">Literal</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e77 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e68 ">distinct</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e71 ">Specifies if a distinct SELECT statement is generated. The default value is
            False.</td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e74 ">Boolean</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e77 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e68 ">readOnly</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e71 ">Specifies if the Update, Delete, and Insert statements are generated. The default value
            is False. When the value is set to true, the statements aren’t generated.</td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e74 ">Boolean</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e77 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e68 ">schemaVersion</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e71 ">Version of the design contract.</td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e74 ">Literal</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e77 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e68 ">backendSystem</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e71 ">Specify sf as the target backend system of the data source.</td>

          <td data-label="Value or Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e74 ">Literal</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e77 ">Yes</td>

        </tr>
      </tbody>
    </table>

You can use these elements in a datasource contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:14.903129657228018%">
        <col style="width:62.89120715350223%">
        <col style="width:22.205663189269746%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32036e229">Element</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32036e232">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32036e235">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e229 ">
            <code>Attributes</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e232 ">Container element that contains all attributes of a data source. By itself, the <code>Attributes</code> property doesn’t have any attributes, but it can
            contain <code>Attribute</code>, <code>DerivedAttribute</code>, <code>DateTimeAttribute</code>, and
            <code>PivotItems</code> sub nodes. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_attributes_datasource_contract.htm&amp;release=264.0.0&amp;type=5" title="Use attributes and its sub elements to specify the columns you want to fetch from the database and build the SQL statement.">Attributes</a>.
          </td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e235 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e229 ">
            <code>Entities</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e232 ">Specifies the database table that the data is collected from. By itself, the <code>Entities</code> property doesn’t have any attributes, but it can
            contain a list of <code>Entity</code> sub nodes. For more
            information, see <a href="https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_entities_datasource_contract.htm&amp;release=264.0.0&amp;type=5" title="Use entities to specify the tables to fetch the data columns from.">Entities</a>.</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e235 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e229 ">
            <code>QueryCondition</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e232 ">
            <p>Use <code>QueryCondition</code> to build the WHERE clause of
              the SQL query. Each data source can have only one query condition. If the query condition
              contains a macro, it’s replaced by the parameter of the same name during run time. If you
              don’t specify a parameter during run time, the macro is replaced by an empty string. Here’s
              an example:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;QueryCondition&gt;&lt;![CDATA[
      PrdSales.SalesSegmentState = '4'
          AND PrdProduct.State='4'
          AND CndMain.ValidFrom &lt;= '#commitDate#'
          AND CndMain.ValidThru &gt;= '#commitDate#'      
      AND CndMain.PriceType = CndMain.DefaultPriceType
      AND CndMain.PriceListType = CndMain.DefaultPriceListType
      AND CndMain.MetaId = 'ProductPrice'       
          #addCond_FieldState#
          #addCond_NewState#
          #addCond_ForeignProduct#
  ]]&gt;&lt;/QueryCondition&gt;
</code></pre>
          </td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e235 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e229 ">
            <code>Parameters</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e232 ">
            <p>Specifies the element value which calls the datasource for execution. You can model and
              use parameters in the JOIN and QUERY conditions to filter the result set. A parameter
              replaces the corresponding query condition macro during run time. The name attribute in
              Parameter replaces the corresponding macro in the query condition. For more information, see
              <a href="https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_parameters_datasource_contract.htm&amp;release=264.0.0&amp;type=5" title="Parameters are modeled and can be used in the JOIN and QUERY conditions to filter the result set.">Parameters</a>. Here’s the
              name of a pKey attribute.
            </p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;Parameters&gt;
  &lt;Parameter name="callPKey"/&gt;
  &lt;Parameter name="customerPKey" type="TEXT"/&gt;
&lt;/Parameters&gt;
</code></pre>
          </td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e235 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e229 ">
            <code>OrderCriteria</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e232 ">
            <p>Describes the sorting order of the query result set. These are the attributes in
              <code>OrderCriteria</code>. All attributes are required and they
              take the literal type of data.
            </p>
            <ul>
              <li><code>entity</code> - Name of a database table.</li>
              <li><code>attribute</code> - Name of a column of the table.
                Capitalize the first letter of the value.</li>
              <li><code>direction</code> - Specify the sorting direction as
                ascending (ASC) or descending (DESC).</li>
            </ul>
            <p>Here’s an example:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;OrderCriteria&gt;
  &lt;OrderCriterion entity="PrdProduct" attribute="PKey" direction="ASC" /&gt;
&lt;/OrderCriteria&gt;
</code></pre>
          </td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e235 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e229 ">
            <code>GroupBy</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e232 ">
            <p>Defines the attributes and their order used to create the GroupBy clause of the SELECT
              statement. The grouping criteria consist of one or more <code>GroupByCriterion</code> elements. For
              example,</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;GroupBy&gt;
  &lt;GroupByCriterion entity="ClbMeta" attribute="VisitType" /&gt;
&lt;/GroupBy&gt;
</code></pre>
          </td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e235 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e229 ">
            <code>GroupByCriterion</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e232 ">
            <p>These attributes are required in a <code>GroupByCriterion</code> element:</p>
            <ul>
              <li><code>entity</code> - Name of the entity or table.</li>
              <li><code>attribute</code> - Name of the attribute or column in a
                table. Capitalize the first letter of the value.</li>
            </ul>
          </td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e235 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e229 ">Macros</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e232 ">Macros are shortcuts used in the SQL statements that are replaced at run time. There
            are framework macros and parameter macros that are customizable at design time. For more
            information, see <a href="https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_standard_macros_datasource_contract.htm&amp;release=264.0.0&amp;type=5" title="Macros are shortcuts used in SQL statements that are replaced at run time.">Macros</a>.</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e235 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e229 ">
            <code>QuickSearchParameters</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e232 ">
            <p>Use <code>QuickSearchParameters</code> to specify the columns
              that the quick search keywords or parameters should be passed in.&nbsp;Contains one or more
              <code>QuickSearchParameter</code> elements. The generator creates
              code to add <code>QuickSearchParameter</code> to the SELECT statement
              if at least one <code>QuickSearchParameter</code> is available. The
              required attribute in a <code>QuickSearchParameter</code> element is:
            </p>
            <ul>
              <li><code>name</code> - Specifies the name of the attribute to
                search with. Ensure that the specified attribute exists in the app.</li>
            </ul>
            <p>For example,</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;QuickSearchParameters&gt;
  &lt;QuickSearchParameter name="customer.name"/&gt;
  &lt;QuickSearchParameter name="customer.id"/&gt;
  &lt;QuickSearchParameter name="address.fullAddress"/&gt;
&lt;/QuickSearchParameters&gt;
</code></pre>
          </td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e235 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e229 ">
            <code>ConditionalParameters</code>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e232 ">
            <p>Use conditional parameters for optional WHERE conditions. These conditions only apply
              only if the parameters passed to the data source contain the named parameter.</p>
            <p>The sub nodes
              of <code>ConditionalParameters</code> are:</p>
            <ul>
              <li><code>ConditionalParameter</code> - Use this subnode to define
                additional conditions if the parameter is passed into the datasource. Specify entity name
                in the required attribute name for ConditionalParameter.</li>
              <li><code>SimpleConditions</code> - Use this subnode to define one
                or more&nbsp;modeled conditions if a parameter is set. The required attributes are
                leftSideValue, comparator, rightSideType, and rightSideValue. <p>In this example, the
                  parameters passed to the data source during run time contain a parameter named
                  customerPKey and an additional WHERE condition. The WHERE condition compares the
                  JobList.BpaMainPKey column with the value of the customerPKey parameter. You can either
                  pass the comparator as a macro or set it explicitly.</p>
              </li>
            </ul>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>&lt;ConditionalParameters&gt;
&lt;ConditionalParameter name="customerPKey"&gt;
&lt;SimpleConditions&gt;
&lt;Condition leftSideValue="JobList.BpaMainPKey" comparator="#customerPKeyComp#"
rightSideType="Attribute" rightSideValue="'#customerPKey#'" /&gt;
&lt;/SimpleConditions&gt;
&lt;/ConditionalParameter&gt;
&lt;/ConditionalParameters&gt;
</code></pre>
          </td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d32036e235 ">No</td>

        </tr>
      </tbody>
    </table>

## Comparison Operators

Use these comparison operators within the join or WHERE clause.

  
| Operator | Equivalent SQL Operator | Description |
| --- | --- | --- |
| EQ | \= | Equal to |
| NE | <> | Not Equals |
| LT | < | Less Than |
| LE | <= | Less Than or Equal to |
| GT | \> | Greater Than |
| GE | \>= | Greater Than or Equal to |

- **[Attributes](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_attributes_datasource_contract.htm&release=264.0.0&type=5)**  
    Use attributes and its sub elements to specify the columns you want to fetch from the database and build the SQL statement.
- **[PivotItems](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pivotitems_datasource_contract.htm&release=264.0.0&type=5)**  
    PivotItems in a datasource contract cover the differences between schemas.
- **[Entities](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_entities_datasource_contract.htm&release=264.0.0&type=5)**  
    Use entities to specify the tables to fetch the data columns from.
- **[Parameters](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_parameters_datasource_contract.htm&release=264.0.0&type=5)**  
    Parameters are modeled and can be used in the JOIN and QUERY conditions to filter the result set.
- **[Standard Macros](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_standard_macros_datasource_contract.htm&release=264.0.0&type=5)**  
    Macros are shortcuts used in SQL statements that are replaced at run time.
- **[Sample SQL Statement Generated From a Datasource Contract](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_samplesql_datasource_contract.htm&release=264.0.0&type=5)**  
    This sample shows the SELECT statement generated for a datasource contract