---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 237b4f3293e5afaf428eaa97a276e9e43836a4238a08d85fa33479144155e722
title: Perform a Campaign
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/performing_a_campaign_via_the_web_service_api.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/performing_a_campaign_via_the_web_service_api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40dfee3e0edfe2cc6ad4a4a7f8ccdd0c39462b2add3fcc395f51afd1115fabde
products:
  - Marketing Cloud Engagement
---
# Perform a Campaign

You can use SOAP API to start a Marketing Cloud Engagement campaign.

**note:** This information applies to legacy campaigns. To manage modern journeys, automations, and triggered sends, use REST API. See [Related Items](#related-items).

Use these code examples to construct your own API calls.

## .NET Code Example.

```csharp
private void ButtonClick()
{
    string status = String.Empty;
    string interactionID = PerformCampaign("3640");
    Boolean Complete = false;
    if (!interactionID.Equals(""))
    {
        do
        {
            Complete = RetrieveCampaignStatus(interactionID, out status);
            Thread.Sleep(1000);
        } while (!Complete);
    }
    Console.WriteLine("Status: " + status);
}
public string PerformCampaign(string CampaignCustomerKey)
{
    SoapClient api = new SoapClient();
    api.ClientCredentials.UserName.UserName = "X";
    api.ClientCredentials.UserName.Password = "X";
    // Intialize the variables
    string requestID;
    string status;
    string statusmessage;
    Campaign camp = new Campaign();
    camp.CustomerKey = CampaignCustomerKey;
    PerformResult[] presult = api.Perform(new PerformOptions(), "start", new APIObject[] { camp }, out status, out statusmessage, out requestID);
    foreach (PerformResult result in presult)
    {
        return result.Task.InteractionObjectID;
    }
    return "";
}
public Boolean RetrieveCampaignStatus(string InteractionObjectID, out string status)
{
    status = "OK";
    Boolean Complete = true;
    SoapClient api = new SoapClient();
    api.ClientCredentials.UserName.UserName = "X";
    api.ClientCredentials.UserName.Password = "X";
    String requestID;
    APIObject[] results;
    RetrieveRequest rr = new RetrieveRequest();
    rr.ObjectType = "AsyncActivityStatus";
    //Create the filter based on the passed in value
    SimpleFilterPart fp = new SimpleFilterPart();
    fp.SimpleOperator = SimpleOperators.equals;
    fp.Property = "ParentInteractionObjectID";
    fp.Value = new string[] { InteractionObjectID };
    rr.Filter = fp;
    //Set the properties needed in the response
    rr.Properties = new string[] { "Status", "ParentInteractionObjectID" };
    String RetrieveStatus = api.Retrieve(rr, out requestID, out results);
    // If the retrieve was successful, get the status of all the associated tasks
    if (RetrieveStatus.Equals("OK") && results.Length > 0)
    {
        foreach (ObjectExtension oe in results)
        {
            String objectStatus = "";
            foreach (APIProperty prop in oe.Properties)
            {
                if (prop.Name.Equals("Status"))
                    objectStatus = prop.Value;
            }
            if (!objectStatus.Equals("Complete") && !objectStatus.Equals("Completed") && !objectStatus.Equals("Error"))
                Complete = false;
            if (objectStatus.Equals("Error"))
                status = "Error";
        }
    }
    else
    {
        Complete = true;
        status = "Error";
    }
    Console.WriteLine("Completed: " + Complete.ToString());
    return Complete;
}
```

The sample code below performs a program that imports a subscriber

```csharp
using System;
using System.Configuration;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.UI;
using System.Web.UI.HtmlControls;
using System.Web.UI.WebControls;
using System.Web.UI.WebControls.WebParts;
using System.Xml.Linq;
using etAPI;
public partial class CampaignPerform : System.Web.UI.Page
{
    //Global Variables
    private SoapClient client = new SoapClient();
    protected void Page_Load(object sender, EventArgs e)
    {
        //Authenticate
        client.ClientCredentials.UserName.UserName = System.Configuration.ConfigurationSettings.AppSettings["wsUserName"];
        client.ClientCredentials.UserName.Password = System.Configuration.ConfigurationSettings.AppSettings["wsPassword"];
        if (!IsPostBack)
        {
        }
    }
    protected void btnSubmit_Click(object sender, EventArgs e)
    {
        try
        {
            //Create Subscriber object [Interactions > My Programs]
            Campaign camp = new Campaign();
            camp.CustomerKey = "SampleTrackingExtract";
            try
            {
                //Call the Perform method on the ImportDefinition object
                string pStatus = String.Empty;
                string pMessage = String.Empty;
                string pRequestID = String.Empty;
                PerformResult[] pResults = client.Perform(new PerformOptions(), "Start", new InteractionBaseObject[] { camp }, out pStatus, out pMessage, out pRequestID);
                //Display Results
                lblMessage.Text += "Overall Perform Status: " + pStatus;
                lblMessage.Text += "<br/>";
                lblMessage.Text += "Number of Results: " + pResults.Length;
                lblMessage.Text += "<br/>";
                //Loop through each object returned and display the StatusMessage
                foreach (PerformResult pr in pResults)
                {
                    lblMessage.Text += "Status Message: " + pr.StatusMessage;
                    lblMessage.Text += "<br/>";
                }
            }
            catch (Exception exCreate)
            {
                //Set Message
                lblMessage.Text += "<br/><br/>PERFORM ERROR:<br/>" + exCreate.Message;
            }
        }
        catch (Exception exc)
        {
            //Set Message
            lblMessage.Text += "<br/><br/>###ERROR<br/>" + exc.Message;
        }
    }
}
```

### Java (Axis 1.4) Code Example

```java
public void testStartProgram() throws RemoteException {
    try {
        Soap stub = init();
        // Create the ImportDefinition
        Campaign campaign = new Campaign();
        campaign.setCustomerKey("CODES");
        PerformRequestMsg performRequestMsg = new PerformRequestMsg();
        performRequestMsg.setAction("start");
        performRequestMsg.setOptions(new PerformOptions());
        performRequestMsg.setDefinitions(new InteractionBaseObject[]{campaign});
        PerformResponseMsg performResponseMsg = stub.perform(performRequestMsg);
        System.out.println(performResponseMsg.getOverallStatus());
    } catch (RemoteException e) {
        e.printStackTrace();  //To change body of catch statement use File | Settings | File Templates.
    } catch (IOException e) {
        e.printStackTrace();  //To change body of catch statement use File | Settings | File Templates.
    }
}
```

## Related Items

- [Campaign Object](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/campaign.md)
- [Automation endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_automation_studio_automations)
- [Journey endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_interaction)
- [Transactional Email endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_email)
- [Transactional Push endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_push)
- [Transactional OTT (WhatsApp) endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_ott)
- [Transactional SMS endpoints in REST API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_transactional_messaging_sms)
