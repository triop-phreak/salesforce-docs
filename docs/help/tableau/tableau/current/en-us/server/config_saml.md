---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41e099558f62d833a7dbfc6f8b2644fc2d2f7d8121fa5d444a44eedbcdeeb6d4
title: Configure Server-Wide SAML
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/config_saml.md
canonical_url: https://help.tableau.com/current/server/en-us/config_saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cd03eda744b91d4572b62b8c8c34cfca185017d7cffbf7682377430af2b9320
description: Configure server-wide SAML so all SSO users authenticate through one SAML identity provider.
---
[Skip to main content](#main-content)

# Configure Server-Wide SAML

Configure server-wide SAML when you want all single sign-on (SSO) users on Tableau Server to authenticate through a single SAML identity provider (IdP), or as the first step to configuring site-specific SAML in a multi-site environment.

If you have configured server-wide SAML and are ready to configure a site, see [Configure Site-Specific SAML](https://help.tableau.com/current/server/en-us/saml_site_specific.htm).

The SAML configuration steps we provide make the following assumptions:

- You are familiar with the options for configuring SAML authentication on Tableau Server, as described in the [SAML](https://help.tableau.com/current/server/en-us/saml.htm) topic.
- You have verified that your environment meets the [SAML Requirements](https://help.tableau.com/current/server/en-us/saml_requ.htm), and obtained the SAML certificate files described in those requirements.

## Before you begin

As part of your disaster recovery plan, we recommend keeping a backup of certificate and IdP files in a safe location off of the Tableau Server. The SAML asset files that you upload to Tableau Server will be stored and distributed to other nodes by the Client File Service. However, these files are not stored in a recoverable format. See [Tableau Server Client File Service](https://help.tableau.com/current/server/en-us/server_process_cfs.htm).

**Note:** If you use the same certificate files for SSL, you could alternatively use the existing certificate location for configuring SAML, and add the IdP metadata file to that directory when you download it later in this procedure. For more information, see [Using SSL certificate and key files for SAML](https://help.tableau.com/current/server/en-us/saml_requ.htm#Cert_Name) in the SAML requirements.

If you are running Tableau Server in a cluster, then the SAML certificates, keys, and metadata file will be automatically distributed across the nodes when you enable SAML.

This procedure requires that you upload the SAML certificates to TSM so that they are properly stored and distributed in the server configuration. The SAML files must be available to the browser on the local computer where you are running the TSM web interface in this procedure.

If you have gathered and saved the SAML files to the Tableau Server as recommended in the previous section, then run the TSM web interface from the Tableau Server computer where you copied the files.

If you are running the TSM web interface from a different computer, then you will need to copy all SAML files locally before proceeding. As you follow the procedure below, browse to the files on the local computer to upload them to TSM.

1. Open TSM in a browser:
    
    https://<tsm-computer-name>:8850. For more information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server/en-us/sign_in_tsm.htm).
2. On the Configuration tab, select User Identity & Access, and then select the Authentication Method tab.
    
    ![Tableau Services Manager user authentication settings](/tableau/current/en-us/server/en-us/Img/tsm-ui-user-auth.png "Image")
3. For Authentication Method, select SAML.
4. In the SAML section that appears, complete Step 1 in the GUI, entering the following settings (do not yet select the check box to enable SAML for the server):
    
    - Tableau Server return URL—The URL that Tableau Server users will access, such as https://tableau-server.
        
        Using https://localhost or a URL with a trailing slash (for example, http://tableau\_server/) is not supported.
    - SAML entity ID—The entity ID uniquely identifies your Tableau Server installation to the IdP.
        
        You can enter your Tableau Server URL again here. If you plan to enable site-specific SAML later, this URL also serves as the base for each site's unique ID.
    - SAML certificate and key files— Click Select File to upload each of these files.
        
        If you are using a PKCS#8 passphrase-protected key file, you must enter the passphrase with TSM CLI:
        
        `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
        
        After you provide the information required in Step 1 in the GUI, the Download XML Metadata File button in Step 2 in the GUI becomes available.
5. Now select the Enable SAML authentication for the server checkbox above Step 1 in the GUI.
6. Complete the remaining SAML settings.
    
    1. For Steps 2 and 3, exchange metadata between Tableau Server and the IdP. (Here's where you might need to check in with the IdP's documentation.)
        
        Select Download XML Metadata File, and specify the file location.
        
        If you are configuring SAML with AD FS, you can return to [Step 3: Configure AD FS to accept sign-in requests from Tableau Server](https://help.tableau.com/current/server/en-us/saml_config_adfs_server.htm#step3-config-adfs) of "Configure SAML with AD FS on Tableau Server."
        
        For other IdPs, go to your IdP account to add Tableau Server to its applications (as a service provider), providing the Tableau metadata as appropriate.
        
        Follow the instructions in the IdP's website or documentation to download the IdP's metadata. Save the .xml file to the same location that holds your SAML certificate and key files. For example:
        
        `C:\Program Files\Tableau\Tableau Server\SAML\idp-metadata.xml`
    2. Return to the TSM web UI. For Step 4 in the GUI, enter the path to the IdP metadata file, and then click Select File.
        
        ![Screen shot highlighting the area of the TSM UI where you upload SAML IDP metadata](/tableau/current/en-us/server/en-us/Img/saml_config_upload_idp_metadata.png)
    3. For Step 5, in some cases, you might need to change the assertion values in the Tableau Server configuration to match the assertion names that are passed by your IdP.
        
        You can find assertion names in the IdP's SAML configuration. If different assertion names are passed from your IdP, then you must update Tableau Server to use the same assertion value.
        
        **Tip:** "Assertions" are a key SAML component, and the concept of mapping assertions can be tricky at first. It might help to put this in a tabular-data context, in which the assertion (attribute) name is equivalent to a column heading in the table. You enter that "heading" name, rather than an example of a value that might appear in that column.
    4. For Step 6, select the Tableau applications in which you want to give users a single sign-on experience.
        
        **Note**: The option to disable mobile access is ignored by devices running Tableau Mobile app version 19.225.1731 and higher. To disable SAML for devices running these versions you must disable SAML as a client login option on Tableau Server.
    5. For the SAML sign-out redirect, if your IdP supports single logout (SLO), enter the page you want to redirect users to after they sign out, relative to the path you entered for the Tableau Server return URL.
    6. (Optional) For Step 7, do the following:
        
        - Add a comma-separated value for the `AuthNContextClassRef` attribute. For more information about how this attribute is used, see [SAML compatibility notes and requirements](https://help.tableau.com/current/server/en-us/saml_requ.htm#compatibility).
        - Specify a domain attribute if not sending the domain as part of the username (i.e., `domain\username`). For more information, see [When running multiple domains](https://help.tableau.com/current/server/en-us/saml_requ.htm#multiple_domains).
    7. (Optional) For Step 8, select the Enable capture of user attributes during SAML authentication checkbox. For more information about user attributes, see [Customize and control data access using user attributes](#user_attributes).
        
        ![](/tableau/current/en-us/server/en-us/Img/tsm_ui_saml_user_attributes.png)
7. Click Save Pending Changes after you've entered your configuration information.
8. Click Pending Changes at the top of the page:
    
    ![Tableau Server Manager toolbar indicating that there are pending changes.](/tableau/current/en-us/server/en-us/Img/tsm-ui-pending-changes-btn.png)
9. Click Apply Changes and Restart.

### Before you begin

Before you begin, do the following:

- Go to your IdP's website or application, and export the IdP's metadata XML file.
    
    Confirm that the metadata XML from the IdP includes a SingleSignOnService element, in which the binding is set to `HTTP-POST`, as in the following example:
    
    `<md:SingleSignOnService Binding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" Location="https://SERVER-NAME:9031/idp/SSO.saml2"/>`

- Gather the certificate files and place them on Tableau Server.
    
    In the Tableau Server folder, create a new folder named SAML, and place copies of the SAML certificate files in that folder. For example:
    
    `C:\Program Files\Tableau\Tableau Server\SAML`
    
    This is the recommended location because the user account that runs Tableau Server has the necessary permissions to access this folder.

### Step 1: Configure return URL, SAML entity ID, and specify certificate and key files

1. Open the command prompt shell and configure the SAML settings for the server (replacing placeholder values with your environment path and file names).
    
    `tsm authentication saml configure --idp-entity-id https://tableau-server --idp-metadata "C:\Program Files\Tableau\Tableau Server\SAML\<metadata-file.xml>" --idp-return-url https://tableau-server --cert-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.crt>" --key-file "C:\Program Files\Tableau\Tableau Server\SAML\<file.key>"`
    
    For more information, see `[tsm authentication saml configure](https://help.tableau.com/current/server/en-us/cli_authentication_tsm.htm#tsm-auth-saml-config)`.
2. If you are using a PKCS#8 key that is protected with a passphrase, enter the passphrase as follows:
    
    `tsm configuration set -k wgserver.saml.key.passphrase -v <passphrase>`
3. If SAML is not already enabled on Tableau Server; for example, you're configuring it for the first time, or you have disabled it, enable it now:
    
    `tsm authentication saml enable`
4. Apply the changes:
    
    `tsm pending-changes apply`
    
    If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behavior. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/current/server/en-us/cli_pending-changes.htm#pending-changes-apply).

### Step 2: Generate Tableau Server metadata and configure the IdP

1. Run the following command to generate the required XML metadata file for Tableau server.
    
    `tsm authentication saml export-metadata -f <file-name.xml>`
    
    You can specify a file name, or omit the `-f` parameter to create a default file named `samlmetadata.xml`.
2. On your IdP's website or in its application:
    
    - Add Tableau Server as a Service Provider.
        
        Refer to your IdP's documentation for information about how to do this. As part of the process of configuring Tableau Server as a Service Provider, you will import the Tableau Server metadata file you generated from the `export-metadata` command.
    - Confirm that your IdP uses username as the attribute to verify users.

### Step 3: Match assertions

In some cases, you may need to change the assertion values in the Tableau Server configuration to match the assertion names that are passed by your IdP.

You can find assertion names in the IdP's SAML configuration. If different assertion names are passed from your IdP, then you must update Tableau Server to use the same assertion value.

**Tip:** "Assertions" are a key SAML component, and the concept of mapping assertions can be tricky at first. It might help to put this in a tabular-data context, in which the assertion (attribute) name is equivalent to a column heading in the table. You enter that "heading" name, rather than an example of a value that might appear in that column.

The following table shows the default assertion values and the configuration key that stores the value.

<table style="width: 100%;" class="simple-table">
                            <colgroup><col style="width: 33%;">
                            <col style="width: 33%;">
                            <col style="width: 34%;">
                            </colgroup><tbody>
                                <tr>
                                    <th>Assertion</th>
                                    <th>Default value</th>
                                    <th>Key</th>
                                </tr>
                                <tr>
                                    <td>Username</td>
                                    <td><code>username</code>
                                    </td>
                                    <td><code>wgserver.saml.idpattribute.username</code>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Display name</td>
                                    <td><code>displayName</code>
                                    </td>
                                    <td>
                                        <p>Tableau does not support this attribute type.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Email</td>
                                    <td><code>email</code>
                                    </td>
                                    <td>
                                        <p>Tableau does not support this attribute type.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td>Domain</td>
                                    <td>(not mapped by default)</td>
                                    <td><code>wgserver.saml.idpattribute.domain</code>
                                    </td>
                                </tr>
                            </tbody>
                        </table>

To change a given value, run the `tsm configuration set` command with the appropriate key:value pair.

For example, to change the `username` assertion to the value, `name`, run the following commands:

`tsm configuration set -k wgserver.saml.idpattribute.username -v name`

`tsm pending-changes apply`

Alternatively, you can use the `[tsm authentication saml map-assertions](https://help.tableau.com/current/server/en-us/cli_authentication_tsm.htm#TSMmap_assertions)` command to change a given value.

For example, to set the domain assertion to a value called `domain` and specify its value as "example.myco.com," run the following commands:

`tsm authentication saml map-assertions --domain example.myco.com`

`tsm pending-changes apply`

### Optional: Disable client types from using SAML

By default, both Tableau Desktop and the Tableau Mobile app allow SAML authentication.

If your IdP does not support this functionality, you can disable SAML sign-in for Tableau clients using the following commands:

`tsm authentication saml configure --desktop-access disable`

`tsm authentication saml configure --mobile-access disable`

**Note**: The `--mobile-access disable` option is ignored by devices running Tableau Mobile app version 19.225.1731 and higher. To disable SAML for devices running these versions you must disable SAML as a client login option on Tableau Server.

`tsm pending-changes apply`

### Optional: Add AuthNContextClassRef value

Add a comma-separated value for the `AuthNContextClassRef` attribute. For more information about how this attribute is used, see [SAML compatibility notes and requirements](https://help.tableau.com/current/server/en-us/saml_requ.htm#compatibility).

To set this attribute run the following commands:

`tsm configuration set -k wgserver.saml.authcontexts -v <value>`

`tsm pending-changes apply`

## Test the configuration

1. In your web browser, open a new page or tab, and enter the Tableau Server URL.
    
    ![A blank web browser window displays "http://tableau\_server" in the address bar.](/tableau/current/en-us/server/en-us/Img/saml_browser.png)
    
    The browser redirects you to the IdP's sign-in form.
2. Enter your single sign-on user name and password.
    
    ![SAML log in diaglog with fields for username and password.](/tableau/current/en-us/server/en-us/Img/saml_idp_signon.png)
    
    The IdP verifies your credentials and redirects you back to your Tableau Server start page.

## Customize and control data access using user attributes

User attributes are user metadata defined by your organization. User attributes can be used to determine access in a typical attribute-based access control (ABAC) authorization model. User attributes can be any aspect of the user profile, including job roles, departmental membership, management level, etc. They might also be associated with run-time user contexts like where the user is signed in or their language preference.

By including user attributes in your workflow, you can control and customize the user experience through data access and personalization.

- **Data access**: User attributes can be used to enforce data security policies. This ensures that users only see the information they are authorized to see.
- **Personalization**: By passing user attributes like location and role, your content can be customized to display only the information relevant to the user accessing it, making it easier for them to find the information they need.

**Summary of steps to pass user attributes**

The process of enabling user attributes in a workflow is summarized in the following steps:

1. Enable the user attributes setting
2. Include user attributes in the assertion
3. Ensure the content author includes user attribute functions and relevant filters
4. Review the content

### Step 1: Enable the user attributes setting

For security purposes, user attributes are only validated in an authentication workflow when the user attribute setting is enabled by a server admin.

1. Open TSM in a browser:
    
    https://<tsm-computer-name>:8850. For more information, see [Sign in to Tableau Services Manager Web UI](https://help.tableau.com/current/server/en-us/sign_in_tsm.htm).
2. On the CONFIGURATION tab, select User Identity & Access > Authentication Method.
3. Under Authentication Method, select SAML in the drop-down menu.
4. Under **Step 8**, select the Enable capture of user attributes during SAML authentication checkbox.
5. When done, do the following:
    
    1. Click Save Pending Changes.
    2. Click the Pending Changes button at the top of the page.
    3. Click Apply Changes and Restart.

### Step 2: Include user attribute in the assertion

Make sure the assertion contains the user attributes.

**Note:** Attributes in the SAML response are subject to 4096 character limit, with the exception of `scope` or `scp` attributes. If the attributes in the response, including user attributes, exceed this limit, Tableau removes the attributes and passes the `ExtraAttributesRemoved` attribute instead. The content author can then create a calculation with the `ExtraAttributesRemoved` attribute to determine how to display the content to users when the attribute has been detected.

**Example**

Suppose you have an employee, Fred Suzuki, who is a manager located in the South region. You want to ensure that, when Fred reviews reports, he is only able to see data for the South region. In a scenario like this, you might include the Region user attribute in the SAML response like in the example below.

<saml:Assertion xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion"
	<saml;Issuer">https://myidp.okta.com/saml</saml:Issuer">
   <saml;Subject">
	  <saml:NameId Format="urn:oasis:names:tc:SAML:1.1:nameid-format:emailAddress"fsuzuki@example.com</saml:NameID">
   <saml:AttributeStatement xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">
  		<saml:Attribute Name="Region" NameFormat="urn:oasis:names:tc:SAML:2.0:attrname-format:unspecified">
  			<saml:AttributeValue">South</saml:AttributeValue">
    	</saml:Attribute">
   </saml:AttributeStatement">
</saml:Assertion">

### Step 3: Ensure the content author includes attribute functions

Ensure the content author includes the user attribute functions and related filters to control what data can display in their content. To ensure the user attribute assertions are passed to Tableau, the content must contain one of the following user attribute functions:

- `USERATTRIBUTE('attribute_name')`
- `USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')`

The function that the content author uses depends on whether the user attributes are expected to return a single value or multiple values. For more information about these functions and examples of each, see [User Functions](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_user.htm#user_attributes) in the Tableau Help.

**Notes:**

- Preview of the content with these functions are not available when authoring in Tableau Desktop or in Tableau Cloud. The function will return NULL or FALSE. To ensure the user functions work as expected, we recommend the author review the functions after making the content available.
- To ensure content renders as expected, the content author might consider including a calculation that uses the `ExtraAttributesRemoved` that 1) checks for this attribute and 2) determines what to do with the content if it does, such as show a message. Tableau will only add the `ExtraAttributesRemoved` attribute and removes all other attributes (except `scp` or `scope`) when the attributes in the SAML XML exceed 4096 characters. This is to ensure optimal performance and to respect storage limitations.

**Example**

Continuing the example introduced in [Step 2: Include user attribute in the assertion](#step_pass_user_attribute) above, to pass the “Region” user attribute assertion to a workbook, the author can include `USERATTRIBUTEINCLUDES`. For example, `USERATTRIBUTEINCLUDES('Region', [Region])`, where ‘Region’ is the user attribute and \[Region\] is a column in the data. Using the new calculation, the author can create a table with Manager and Sales data. When the calculation is added, the workbook returns “False” values as expected.

![](/tableau/current/en-us/server/en-us/Img/uaf_calc_view.png)

To show only the data associated with the South region in the embedded workbook, the author can create a filter and customize it to show values when the South region is “True.” When the filter is applied, the workbook becomes blank as expected because the function is returning “False” values and the filter is customized to show “True” values only.

![](/tableau/current/en-us/server/en-us/Img/uaf_filter_view.png)

### Step 4: Review the content

Review and validate the content.

**Example**

To conclude the example from [Step 3: Ensure the content author includes attribute functions](#step_include_uaf) above, you can see the Sales data in the view is customized to Fred Suzuki because his user context is the South region.

![](/tableau/current/en-us/server/en-us/Img/uaf_embedded_view_south.png)

Managers from the regions represented in the workbook should see the value associated with their region. For example, Sawdie Pawthorne from the West region sees data specific to her region.

![](/tableau/current/en-us/server/en-us/Img/uaf_embedded_view_west.png)

Managers whose regions are not represented in the workbook see a blank workbook.

### Known issues and limitations

There are a few known issues and limitations you should consider when working with user attribute functions.