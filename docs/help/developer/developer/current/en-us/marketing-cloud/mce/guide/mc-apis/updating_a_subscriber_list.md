---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16bc1d7ffc10ccf26ed809199c1d9c7a3d33ec9aa351759d7245c003c7053fc0
title: Update a Subscriber List
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/updating_a_subscriber_list.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updating_a_subscriber_list.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3eda15e738a94cb4dc0502023687ce43a38c2839de4435f911602fa5d5d61879
products:
  - Marketing Cloud Engagement
---
# Update a Subscriber List

## Why Update a Subscriber List

You can make sure the information about your subscriber list is as current as possible using the Update call.

## How to Update a Subscriber List

Use the sample code below as a model for your own API call.

### Sample .NET Code

```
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
public partial class ListUpdate : System.Web.UI.Page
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
            //Create a GUID to ensure a unique key
            string strGUID = System.Guid.NewGuid().ToString();
            //Create List object [Subscribers > My Subscribers > My Lists]
            List l = new List();
            l.ID = 12345;//required
            l.IDSpecified = true;
            l.Description = "Test List UPDATED from API";
            try
            {
                string uRequestID = String.Empty;
                string uStatus = String.Empty;
                //Call the Update method on the List object
                UpdateResult[] uResults = client.Update(new UpdateOptions(), new APIObject[] { l }, out uRequestID, out uStatus);
                //Display Results
                lblMessage.Text += "Overall Status: " + uStatus;
                lblMessage.Text += "<br/>";
                lblMessage.Text += "Number of Results: " + uResults.Length;
                lblMessage.Text += "<br/>";
                //Loop through each object returned and display the StatusMessage
                foreach (UpdateResult ur in uResults)
                {
                    lblMessage.Text += "Status Message: " + ur.StatusMessage;
                    lblMessage.Text += "<br/>";
                }
            }
            catch (Exception ex)
            {
                //Set Message
                lblMessage.Text += "<br/><br/>UPDATE ERROR:<br/>" + ex.Message;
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

## See Also

- [Update Method](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/update.md)
