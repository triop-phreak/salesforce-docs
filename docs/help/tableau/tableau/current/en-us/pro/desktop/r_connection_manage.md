---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29cea45fb06676666e0a2fad5203899c59c38f95535b2945e43ba0fd8cafa146
title: Pass Expressions with Analytics Extensions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/pro/desktop/r_connection_manage.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-us/r_connection_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 426ae5bd409dfaf41de4d0365935f439738ba738288f2ad7c9602f74bd6fa8fa
description: Configure analytics extensions and pass expressions using SCRIPT functions.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Pass Expressions with Analytics Extensions

Beginning with version 2021.2, you can create multiple analytics extensions connections for any site. Versions prior to 2021.2 are limited to a single analytics extension for any site.

After you create a connection to an analytic extension, you can communicate with your external service through calculated fields. Each calculated field uses the [SCRIPT functions for expressions](#SCRIPT), operating as a table calculation.

**Important:** Beginning with version 2026.3.0 new Rserve connections default to HTTP instead of TCP. You can still configure Rserve connections over TCP and while there is currently no depreciation date for TCP connections, these _will_ eventually be deprecated.

Once deprecated, all connections to Rserve will require HTTP. We recommend that you migrate your existing Rserve TCP connections to HTTP before deprecation. If you do this now you will not need make any additional changes once Rserve TCP is fully deprecated. For details on how to switch an existing Rserve connection from TCP to HTTP, see Migrate Rserve Connections from TCP to HTTP in the [Tableau Cloud](https://help.tableau.com/current/online/en-us/rserve_tcp_to_http.htm) or Tableau Server documentation ([Windows](https://help.tableau.com/current/server/en-us/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/rserve_tcp_to_http.htm)).

## Configure an analytics extension

Tableau supports connections to analytics extensions via a set of SCRIPT functions. Before you can pass any SCRIPT functions to your analytics extension, you need to configure your connection to the service.

1. In Tableau Desktop, click the Help menu, and then select Settings and Performance > Manage Analytics Extension Connection. Select the analytics extension you want to connect to. MATLAB connections are managed by the Analytics Extension API.
    
    ![A dialog of possible connection types, including tabpy, Einstein Discovery, Rserve, and Analytics Extension API](/tableau/current/en-us/pro/desktop/en-us/Img/external_analytics_01.png)
2. Select and configure your analytics service.
    
    <table style="width: 100%;">
                            <colgroup><col style="width: 50%;">
                            <col style="width: 50%;">
                            </colgroup><tbody>
                                <tr>
                                    <td>If you are using <span class="uicontrol">Einstein Discovery</span>, select Enable. Your default browser will open, allowing you to authorize the connection to Salesforce. After connecting, go to the <a href="#Einstein" class="xref">Einstein Discovery</a> section of this help topic to continue. </td>
                                    <td>For all other services (Tabpy, Matlab, and Rserve), one of the following dialogs will appear. Note that Rserve connections as of version 2026.3.0 default to HTTP&nbsp;but give you the option to use the older TCP.</td>
                                </tr>
                                <tr>
                                    <td>
                                        <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/external_analytics_05.png" alt="A dialog box with a message to connect to Einstein Discovery.">
                                    </td>
                                    <td>
                                        <img src="https://help.tableau.com/current/pro/desktop/en-us/Img/external_analytics_04.png" alt="Manage Analytics Extensions Connection form.">
                                    </td>
                                </tr>
                            </tbody>
                        </table>
3. Enter or select a server name using a domain or an IP address.
    
    If your server is using SSL encryption, select the Require SSL option. Tableau will read certificates installed in the operating system key store to establish the secured connection.
    
    Note: Tableau only supports PEM encoded certificates when connecting to TabPy or Rserve.
4. Specify a port.
    - Port 6311 is the default port for plaintext Rserve servers.
    - Port 4912 is the default port for SSL-encrypted Rserve servers.
    - Port 9004 is the default port for TabPy.
5. Click Test Connection.
6. Click Save.

If no connection can be established, an error message is displayed. Click Show Details in the message to see any diagnostic information returned by the server.

### Configure Analytics Extensions in Web Authoring

When using Tableau Cloud web authoring, select Analysis \> Analytics Extension > Manage Connection....

Select which type of connection you want to make, then fill out the required connection information.

![the edit connection dialog for tabpy](/tableau/current/en-us/pro/desktop/en-us/Img/analytics-extensions-edit-connection.png)

- For Tableau Server, see "Configure Connection with Analytics Extension" ([Windows](https://help.tableau.com/current/server/en-us/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/config_r_tabpy.htm)).

### Use Analytics Extensions in Web Authoring

To use an analytics extension, select Analysis \> Analytics Extension > Custom Functions Explorer... then choose the analytics extension you want to use for the workbook. Only one analytics extension can be used per workbook.

![The Analytics Extensions Connections dialog showing a tabpy connection being chosen](/tableau/current/en-us/pro/desktop/en-us/Img/analytics-extensions-choose-connection.png)

## SCRIPT functions for expressions

A series of four SCRIPT functions are available for passing expressions to analytics extensions and obtaining a result. The functions are:

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

See [SCRIPT\_ functions](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_tablecalculation.htm#SCRIPTfunc) for details and examples.

Because connecting to an analytics extension involves some network overhead, it is often most efficient to pass data all at once rather than as individual row values whenever possible. For example if you set addressing to Cell (for example, by clicking the field in the view and choosing Compute Along > Cell), Tableau will make a separate call per row (created by each mark in the visualization) to the analytics extension. Depending on the size of the data, this can result in a very large number of individual calls.

**Note**: Calls expect a single column to be returned with the same number of rows as were sent to the function.

The easiest way to ensure efficient calls are made to the analytics extension is to navigate to Edit Table Calculation and select Specific Dimensions then check the box next to each dimension to put that dimension on addressing. This will generate a single analytics extension call for the entire visualization. Any dimension left un-checked will be partitioned on, generating a separate call for each member in the visualization. If there are many marks in the visualization, it may be advantageous to select Pause Auto Updates while selecting dimensions to prevent frequent runs of the calculation before it is properly computed.

![](/tableau/current/en-us/pro/desktop/en-us/Img/r_extentions_IMG.png)

## Directly query external analytics models

A series of four functions can directly query a deployed model in your analytics extension. This can keep you from having to write lengthy calculations into a script function. Collectively, these are known as the `MODEL_EXTENSION` functions, and just like the above mentioned Script functions, there are four iterations:

- `MODEL_EXTENSION_BOOL`
- `MODEL_EXTENSION_INT`
- `MODEL_EXTENSION_REAL`
- `MODEL_EXTENSION_STR`

The four functions differ only by what values they return. A `MODEL_EXTENSION_BOOL` function returns a Boolean value, for example. In order to use the MODEL\_EXTENSION functions, you need to have a deployed model in your external analytics service, and the external analytics service must allow for direct queries of that model.

Note: Currently, only TabPy models support MODEL\_EXTENSION functions.

### Parts of the MODEL\_EXTENSION function

![](/tableau/current/en-us/pro/desktop/en-us/Img/r_extentions_IMG_4.png)

**A.** The model you are invoking. The model name must match the deployed model.  
**B.** The model's inputs. Talk to your administrator to learn what inputs are expected by the model you are using.  
**C.** The values passed from Tableau to the model.

See [Table Calculation Functions](https://help.tableau.com/current/pro/desktop/en-us/functions_functions_tablecalculation.htm) for details and examples.

Because these SCRIPT functions are table calculations, addressing and partitioning concepts apply. (For an explanation of these concepts, see [The basics: addressing and partitioning](https://help.tableau.com/current/pro/desktop/en-us/calculations_tablecalculations.htm#Basics).) Tableau makes one call to an the analytics extension per partition. This means that for each dimension the calculation is partitioning on, one call will be made for every member of that dimension present in the visualization. For this reason, it is recommended to put dimensions on addressing unless partitioning is necessary.

## TabPy

Python is a widely used high-level programming language for general-purpose programming. By sending Python commands to an analytics extension, you can do things like predicting customer churn or running sentiment analysis.

Tableau Python Server (TabPy) is part of Tableau's expanding range of extensibility options. To install TabPy, visit this [GitHub page](https://github.com/tableau/TabPy). To read more about the possibilities of Python in Tableau, see [Building advanced-analytics applications with TabPy](https://www.tableau.com/about/blog/2017/1/building-advanced-analytics-applications-tabpy-64916).

### Custom Functions Explorer for deployed models

Deployed models can contain schema information that includes a description, the type of arguments they take, what their output is, and similar documentation. The Custom Function Explorer can read that schema and provide point-in-time documentation for those using the model.

For example, a deployed model `translateToEnglish` may look like this:

"translateToEnglish": {
			"description": "Translates a given input to English",
			"type": "model",
			"version": 2,
			"dependencies": \[\],
			"target": null,
			"creation\_time": 1726765000,
			"last\_modified\_time": 1726777904,
			"schema": "{'input': {'type': 'object', 
				'properties': {'phrase': {'type': 'string', 'description': 'phrase which we would like to translate'}}, 
				'required': \['phrase'\]}, 
				'sample': {'phrase': 'Danke'}, 
				'output': {'type': 'string', 'description': 'translated phrase'}}",
		"is\_public": true

The Custom Functions Explorer displays that information and show the user exactly what the model is for and what needs to be updated to bring in their data.

![The Custom Functions Explorer showing the description, inputs, outputs, and syntax of a deployed model](/tableau/current/en-us/pro/desktop/en-us/Img/custom_function_explorer.png)

#### Use the Custom Functions Explorer

You may need to perform some or all of these steps, depending on your current configuration:

1. Deploy a TabPy server. See the [TabPy documentation on GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) for details.
    - **Note**: Custom functions explorer requires TabPy version 2.12.2 or later. To update your TabPy version, refer to the [GitHub documentation](https://github.com/tableau/TabPy/blob/master/docs/server-install.md).
2. Start a Tabpy server with a deployed model.
3. In Tableau, turn on the Analytics Extension Connection.
    - In Tableau Desktop: Help menu > Settings and Performance > Manage Analytics Extension Connection…
    - On the web: Analysis menu > Analytics Extensions > Custom Functions Explorer
4. Enter the **Hostname** and **Port**.

Once you're in a workbook with a data connection and Analytics Extensions connected to a running TabPy instance, you can use the Custom Functions Explorer:

1. On a worksheet with the data source already connected, go to the Analysis menu > Analytics Extension Custom Functions Explorer (on the web, Analysis > Analytics Extensions > Custom Functions Explorer...).
2. Select the one you want and click the Copy to Clipboard button.

- Only models with the parameter `is_public=True` appear in the list. This parameter is False by default. Models where `is_public=False` are still available to use as model extension calculations, they just don't appear in the Custom Functions Explorer.
- If the Custom Functions Explorer appears empty or is missing a deployed model you want to use, verify `is_public` is set to True for the deployed model. See the [TabPy documentation on GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) for details.
- If a deployed model doesn't have a schema, the Custom Functions Explorer is less useful but still has the **Copy to Clipboard** option.

4. Create a new calculation and, for the function, paste in the syntax copied to clipboard.
5. Replace any **InputField** placeholder with the field in your data source you'd like to use in the model.
    - Note that as for all table calcs, you'll need to aggregate the input. For strings, MIN, MAX, and ATTR are possible aggregations.

Einstein Discovery

Einstein Discovery is a powerful analytics tool in Salesforce that makes use of machine learning to provide insights and predictions. Einstein Discovery requires the Einstein Analytics Plus license, Tableau CRM Plus license, or the Einstein Predictions license, which are available for an extra cost. For related information, see [Requirements for access](https://help.tableau.com/current/pro/desktop/en-us/einstein_discovery_predictions.htm#Requirem).

For more information about Einstein Discovery, see [Getting Started with Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/), and [Explain, Predict, and Take Action with Einstein Discovery](https://help.tableau.com/current/pro/desktop/en-us/%3Chttp://Explain, Predict, and Take Action with Einstein Discovery in Salesforce>) in Salesforce help. You can also expand your knowledge with the [Gain Insight with Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) trail in [Trailhead](https://trailhead.salesforce.com/en/home).

**Note**: Einstein Discovery in Tableau is powered by [salesforce.com](https://www.salesforce.com/). Consult your agreement with [salesforce.com](https://www.salesforce.com/) for applicable terms.

### Integrate Einstein Discovery models into Tableau

With Tableau connected to the Einstein Discovery analytics extension, you can embed predictions directly in calculated fields and Tableau Table Extensions. In Salesforce, use Model Manager to auto-generate a Tableau table calculation script, and then paste that script into a calculated field for use in a Tableau workbook. The table calculation script accesses predictive models deployed in Salesforce by calling the prediction ID and passing the data required for the model.

**Note**: You can optionally include additional parameters in the script that has been generated by Model Manager for use with table calculations or Tableau Table Extensions. For more information, see [Add optional parameters to the script generated by Model Manager](#OptionalParams).

#### Embed a prediction in a calculation

1. Open your Einstein Discovery Salesforce account and navigate to the Model Manager. Select a model to integrate into Tableau. On the model tab, select Edit Settings \> Create Tableau Table Calculation.
    
    ![Prediction settings for a model named “Maximize On Time Delivery” with a context menu expanded to reveal the Create Tableau Table Calculation option.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_calcscript_modelmgr.png)
    
    Model Manager generates a script containing the ID of the prediction definition you want to use, the fields (variables) used in the model, and the corresponding source fields in Tableau.
    
    ![A Tableau table calculation window with a code snippet.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_calcscript.png)
2. Click Copy to Clipboard.
3. In a Tableau workbook, select Analysis \> Create Calculated Field, and then paste the generated script in the Calculation Editor.
    
    Replace the fields names inside each ATTR or SUM function with the name of the matching field in your Tableau data, then save the calculated field.
    
    ![A code snippet that displays a script that defines a prediction model for on-time delivery.](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_calcfieldscript.png)
    
    The calculation can be used just like any other Tableau calculation. For more information, see [SCRIPT functions for expressions](#SCRIPT) below.
    
    When the script runs, it sends a prediction request (with the input data) to the prediction definition in Salesforce. Einstein Discovery returns the results to Tableau, where it appears in your worksheet or dashboard.

#### Embed a prediction in a Tableau Table Extension

The script generated by Model Manager can also be used to create a Tableau Table Extension. To use a script generated by Model Manager for a table extension, remove the SCRIPT\_REAL portion of the script and include only the request body that is contained in the curly braces.

#### Add optional parameters to the script generated by Model Manager

You can optionally include additional parameters in the script that has been generated by Model Manager. These parameters are completely optional; the script will work with or without them. These optional parameters can be used with either a calculated field or with a table extension.

<table style="width: 100%; margin-left: 0; margin-right: auto;">
                    <colgroup><col style="width: 20%">
                    <col style="width: 30%">
                    <col style="width: 50%">
                    </colgroup><thead>
                        <tr>
                            <th>Optional Parameters</th>
                            <th>
                                <p>Syntax</p>
                            </th>
                            <th>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>maxMiddleValues</td>
                            <td><code>"maxMiddleValues": integer</code>
                            </td>
                            <td>
                                <p>Specifies the number of top predictors to return in the response.</p>
                                <p>Set to an integer number.</p>
                                <p>Can only be used with Regression and Binary Classification Models.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>maxPrescriptions</td>
                            <td><code>"maxPrescriptions": integer</code>
                            </td>
                            <td>
                                <p> Specifies the maximum number of improvements to return in the response.</p>
                                <p>Set to an integer number.</p>
                                <p>Can only be used with Regression and Binary Classification Models.</p>
                            </td>
                        </tr>
                        <tr>
                            <td>showMultiClassProbabilities</td>
                            <td><code>"showMultiClassProbabilities": boolean</code>
                            </td>
                            <td>
                                <p>Choose whether to show the probabilities for a Multi-class Classification Model.</p>
                                <p>Set to true or false.</p>
                                <p>Can be only be used with Multi-class  Classification Models.</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

The following example script shows how you might use these optional parameters in a script for a calculated field.

SCRIPT\_REAL(  
'{ "modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false }',  
SUM(\[Postal Code\]), ATTR(\[City\]), ATTR(\[Ship Mode\]), SUM(\[Row ID\]), SUM(\[Profit\]), ATTR(\[Category\]), ATTR(\[Sub-Category\]), 
     ATTR(\[Order Date\]), SUM(\[Quantity\]), ATTR(\[Ship Date\]), ATTR(\[Region\]), SUM(\[Sales\]), ATTR(\[State\]), ATTR(\[Segment\])  
)

![Example of SCRIPT\_REAL function with script for Einstein Discovery prediction model added to a Tableau calculation as an analytics extension, showing use of optional parameters](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_optionalparams.png)

The next example shows use of this script with a table extension. For a table extension, include only the script in the curly braces. Don't include the SCRIPT\_REAL function and attributes outside of the curly braces.

{  
"modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false  
}

![Example of script for Einstein Discovery prediction model added to a Tableau Table Extension showing use of optional parameters](/tableau/current/en-us/pro/desktop/en-us/Img/EDpredictions_optionalparams_tte_sm.png)

## Rserve

R is an open source software programming language and a software environment for statistical computing and graphics.

**Important:** Beginning with version 2026.3.0 new Rserve connections default to HTTP instead of TCP. You can still configure Rserve connections over TCP and while there is currently no depreciation date for TCP connections, these _will_ eventually be deprecated.

Once deprecated, all connections to Rserve will require HTTP. We recommend that you migrate your existing Rserve TCP connections to HTTP before deprecation. If you do this now you will not need make any additional changes once Rserve TCP is fully deprecated. For details on how to switch an existing Rserve connection from TCP to HTTP, see Migrate Rserve Connections from TCP to HTTP in the [Tableau Cloud](https://help.tableau.com/current/online/en-us/rserve_tcp_to_http.htm) or Tableau Server documentation ([Windows](https://help.tableau.com/current/server/en-us/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/rserve_tcp_to_http.htm)).

### Implementing Rserve connections

Tableau Desktop can connect to R via either plaintext or SSL-encrypted traffic. For direction on which type to use, consult your system administrator.

### Intermediate certificate chain for Rserve analytics extension

**Note:** Users don't have to use Tableau Server to connect Tableau Desktop to Rserve.

You must install a full certificate chain on Tableau Desktop computers (Windows and Mac) that are connecting to a Rserve external connection through Tableau Server. This requirement is due to how Rserve manages the handshake on secure connections.

Importing a root certificate on the Tableau Desktop is not sufficient, the entire certificate chain must be imported onto the client computer.

## MATLAB

MATLAB is a high-level language that connects through the Analytics Extension API that enables you to perform computationally intensive tasks faster than with traditional programming languages such as C, C++, and Fortran. You can use MATLAB in a wide range of applications, including signal and image processing, communications, control design, test and measurement, financial modeling and analysis, and computational biology. For information on how to configure your MATLAB server to work with Tableau please contact [MATLAB support](mailto:EISupport_Tableau@mathworks.com).

To read more about the possibilities of MATLAB in Tableau, see [Put your MATLAB models and algorithms to work in Tableau](https://www.tableau.com/about/blog/2017/8/put-your-matlab-models-and-algorithms-work-tableau-74016).

## Share a workbook that requires an analytics extension connection

You might need to send a workbook that contains analytics extension functionality to other users, who may be using different copies of Tableau Desktop on other computers. Or, users may download a workbook from Tableau Server that contains analytics extension functionality. If you share your workbook with someone, they must configure analytics extension connections on their computers.

## Publish a workbook that requires an analytics extension connection

- For Tableau Server, see "Configure Connection with Analytics Extension" ([Windows](https://help.tableau.com/current/server/en-us/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/en-us/config_r_tabpy.htm)).

Upon successfully publishing, you must select which of the configured analytics extensions to associate with the workbook.

![A warning message that pops up when no connector has been chosen for the workbook.](/tableau/current/en-us/pro/desktop/en-us/Img/R_extentions_IMG_2_500x430.png)

## Other articles in this section