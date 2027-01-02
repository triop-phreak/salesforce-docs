---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87a982bdcfb3344c74d5883d6d243365c2736db6d923f738125f54427a9ab3d5
title: Verify the WSDL Environment (WSDL-Based APIs)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-developer-environment-tipsheet/guides/tip-sheets/salesforce-developer-environment-tipsheet/salesforce-developer-environment-verify-wsdl.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-developer-environment-tipsheet/guide/salesforce-developer-environment-verify-wsdl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 425bb00be95271e897830aa775492d630ee0b4bbd641569260282db3887fe002
products:
  - Salesforce Platform
---

# Verify the WSDL Environment (WSDL-Based APIs)

You can verify your developer environment with a simple Java test application in Eclipse.

You should have the JDK, Eclipse, and WSC installed, and have generated the Java stub .jar files for the WSDL files that you need to use. You’ll need the stub .jar file for either the Enterprise or Partner WSDL to follow the verification steps.

1.  Run Eclipse. Click **File** | **New** | **Java Project** and name the project SF-WSC-Test.

2.  Add the WSC and stub .jar files to your project. Click **Project** | **Properties** | **Java Build Path** | **Libraries**, click **Add External JARs**, select the WSC, and stub .jar files, and click **OK**.

3.  Add a new folder to the src folder by right-clicking src, then select **New** | **Folder** and use wsc as the folder name.

4.  Create a new class by right-clicking wsc and selecting **New** | **Class**. Name the class `Main`.

5.  Replace the code Eclipse generates for Main.java as described in the following section.


Use the following simple login example code for your Main.java class. Replace `YOUR DEVORG USERNAME` with your developer organization username, and replace `YOUR DEVORG PASSWORD AND SECURITY TOKEN` with your developer organization password appended with your security token. If you did not set a security token in your organization, just provide your password. A GitHub Gist of this code is available here: [https://gist.github.com/anonymous/78864d2c4ccfe4e983ef](https://gist.github.com/anonymous/78864d2c4ccfe4e983ef).


```java
package wsc;

import com.sforce.soap.enterprise.Connector;
import com.sforce.soap.enterprise.EnterpriseConnection;
import com.sforce.ws.ConnectionException;
import com.sforce.ws.ConnectorConfig;

public class Main {
    static final String USERNAME = "YOUR DEVORG USERNAME";
    static final String PASSWORD = "YOUR DEVORG PASSWORD AND SECURITY TOKEN";
    static EnterpriseConnection connection;

    public static void main(String[] args) {

        ConnectorConfig config = new ConnectorConfig();
        config.setUsername(USERNAME);
        config.setPassword(PASSWORD);

        try {

            connection = Connector.newConnection(config);

            // display some current settings
            System.out.println("Auth EndPoint: "+config.getAuthEndpoint());
            System.out.println("Service EndPoint: "+config.getServiceEndpoint());
            System.out.println("Username: "+config.getUsername());
            System.out.println("SessionId: "+config.getSessionId());

        } catch (ConnectionException e1) {
            e1.printStackTrace();
        } 
    }
}

```

The following example output shows a typical successful run of this code.

```nolang
Auth EndPoint: https://login.salesforce.com/services/Soap/c/27.0
Service EndPoint: https://yourInstance.salesforce.com/services/Soap/c/27.0/00DU0000000L5f0
Username: testuser@testorg.com
SessionId: 00DU0000000Q5f0!ARoAQDjpkH.NReBp_vBLZ124aDbgYM_v7so9ciUu
```

If the verification Java project runs and displays output that matches your organization, your developer environment is set up and you can start developing Java applications that integrate with Salesforce.

