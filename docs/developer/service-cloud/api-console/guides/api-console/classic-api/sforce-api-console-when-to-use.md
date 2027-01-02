---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7bafe51a2eea1edea56195081626074c7eed2e9dd5f3c03241b931e6bbfee33
title: When to Use the Salesforce Console Integration Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/api-console/guides/api-console/classic-api/sforce-api-console-when-to-use.md
canonical_url: https://developer.salesforce.com/docs/service/api-console/guide/sforce-api-console-when-to-use.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ba5ae55d47ff8d3a22b433a0c2f7ca66d5b8300b35395e7833fde8c024fddcc
products:
  - Service Cloud
---

# When to Use the Salesforce Console Integration Toolkit

The Salesforce Console Integration Toolkit helps advanced administrators and developers implement custom functionality for the Salesforce console. For example, you can use the Salesforce Console Integration Toolkit to display Visualforce pages or third-party content as tabs in the Salesforce console. The Salesforce Console Integration Toolkit is an API that uses browsers as clients to display pages in the console.

Your organization may have complex business processes that are unsupported by Salesforce Console Integration Toolkit functionality. Not to worry. When this is the case, the Lightning Platform offers advanced administrators and developers several ways to implement custom functionality.

The following table lists additional features that developers can use to implement custom functionality for Salesforce organizations.

<sfdocstbl><table>
<col>
</col>
<col>
</col>
<thead>
  <tr>
    <th>
      Feature
    </th>
    <th>
      Description
    </th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>
      SOAP API
    </td>
    <td>
      <p>
        Use standard SOAP API calls when you want to add functionality to a composite application that processes only one type of record at a time and does not require any transactional control (such as setting a Savepoint or rolling back changes).
      </p>
      <p>
        For more information, see the
        <a href="https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/">SOAP API Developer Guide</a>
        .
      </p>
    </td>
  </tr>
  <tr>
    <td>
      Visualforce
    </td>
    <td>
      <p>
        Visualforce consists of a tag-based markup language that gives developers a more powerful way of building applications and customizing the Salesforce user interface. With Visualforce you can:
      </p>
      <ul>
        <li>
          <p>
            Build wizards and other multistep processes.
          </p>
        </li>
        <li>
          <p>
            Create your own custom flow control through an application.
          </p>
        </li>
        <li>
          <p>
            Define navigation patterns and data-specific rules for optimal, efficient application interaction.
          </p>
        </li>
      </ul>
      <p>
        For more information, see the
        <a href="https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/">Visualforce Developer's Guide</a>
        .
      </p>
      <p>
        Due to third-party cookie restrictions in modern web browsers, Visualforce pages can’t load in Salesforce Classic console apps when third-party cookies are disabled. See
        <a href="https://help.salesforce.com/s/articleView?id=003786014&type=1">Visualforce Limitations in Salesforce Classic When Third-Party Cookies are Blocked</a>
        .
      </p>
    </td>
  </tr>
  <tr>
    <td>
      Apex
    </td>
    <td>
      <p>
        Use Apex if you want to:
      </p>
      <ul>
        <li>
          <p>
            Create Web services.
          </p>
        </li>
        <li>
          <p>
            Create email services.
          </p>
        </li>
        <li>
          <p>
            Perform complex validation over multiple objects.
          </p>
        </li>
        <li>
          <p>
            Create complex business processes that aren’t supported by Flow Builder.
          </p>
        </li>
        <li>
          <p>
            Create custom transactional logic (logic that occurs over the entire transaction, not just with a single record or object).
          </p>
        </li>
        <li>
          <p>
            Attach custom logic to another operation, such as saving a record, so that it occurs whenever the operation is executed, regardless of whether it originates in the user interface, a Visualforce page, or from SOAP API.
          </p>
        </li>
      </ul>
      <p>
        For more information, see the
        <a href="https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/">Apex Developer Guide</a>
        .
      </p>
    </td>
  </tr>
</tbody>
</table></sfdocstbl>

