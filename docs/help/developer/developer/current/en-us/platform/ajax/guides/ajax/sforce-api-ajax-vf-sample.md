---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 119f2826b8b5c69615f85dce7ce20eb83951f4804eb19eea4eca891f0507f2d5
title: Sample Visualforce Page Using the AJAX Toolkit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/ajax/guides/ajax/sforce-api-ajax-vf-sample.md
canonical_url: https://developer.salesforce.com/docs/platform/ajax/guide/sforce-api-ajax-vf-sample.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 827acde524747862330d530929bc07b58706aa2fc9e4e7caffae8b4ad72dedcd
products:
  - Salesforce Platform
---

# Sample Visualforce Page Using the AJAX Toolkit

This example demonstrates using the AJAX Toolkit in a Visualforce page.

To add JavaScript to a Visualforce page, use this procedure:

1.  Create the Visualforce page. For more information, see the *[Visualforce Developer's Guide](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/)*.
2.  Cut and paste the following sample code into your Visualforce page.

    The JavaScript code queries your organization and returns every account ID, account name, and industry type, if any:

    
    ```html
    
    <apex:page >
        <script type="text/javascript">
        var __sfdcSessionId = '{!GETSESSIONID()}';
        </script>
        <script src="../../soap/ajax/68.0/connection.js"
              type="text/javascript"></script>
        <script type="text/javascript">     window.onload = setupPage;
        function setupPage() {
          //function contains all code to execute after page is rendered
    
          var state = { //state that you need when the callback is called
              output : document.getElementById("output"),
              startTime : new Date().getTime()};
    
          var callback = {
              //call layoutResult if the request is successful
              onSuccess: layoutResults,
    
              //call queryFailed if the api request fails
              onFailure: queryFailed,
              source: state};
    
          sforce.connection.query(
              "Select Id, Name, Industry From Account order by Industry",
               callback);
      }
    
      function queryFailed(error, source) {
        source.output.innerHTML = "An error has occurred: " + error;
      }
    
      /**
      * This method will be called when the toolkit receives a successful
      * response from the server.
      * @queryResult - result that server returned
      * @source - state passed into the query method call.
      */
      function layoutResults(queryResult, source) {
        if (queryResult.size > 0) {
          var output = "";
    
          //get the records array
          var records = queryResult.getArray('records');
    
          //loop through the records and construct html string
          for (var i = 0; i < records.length; i++) {
            var account = records[i];
    
            output += account.Id + " " + account.Name +
                " [Industry - " + account.Industry + "]<br>";
          }
    
        //render the generated html string
        source.output.innerHTML = output;
        }
      }
      </script>
    
        <div id="output"> </div>
       
    </apex:page>
    
    ```


After you created and navigated to the Visualforce page, you see text similar to this image:

![output of scontrol, list of Ids, names, and value for industry](https://developer.salesforce.com/media/ajax/scontrol_output.gif)

**note:** You can also use an Apex controller to create the Visualforce page. However, this sample is about basic functionality with the AJAX Toolkit that contains API calls and processes Salesforce data.

