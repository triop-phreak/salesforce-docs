---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 469468e95e69937a1151ec0ca985931594e8fb4eb8dbb17062605daa263d43a5
title: Sample Flexcard Test (Java)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_utam_sample_test_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_utam_sample_test_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe39c57cb67a36a71cd7e98cad43312069a0d3eca25adef2d34541a7483b173f
description: This example demonstrates the complete end-to-end user journey, including setup, navigation, and interaction with Flexcards.
products:
  - Omnistudio
release: "264"
---
# Sample Flexcard Test (Java)

This example demonstrates the complete end-to-end user journey, including setup, navigation, and interaction with Flexcards.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_example.png)

Example

```java
package utam.examples.salesforce.web;

import org.testng.annotations.AfterTest;
import org.testng.annotations.BeforeTest;
import org.testng.annotations.Test;
import org.testng.Assert;
import utam.utils.salesforce.TestEnvironment;
import utam.omnistudio.flexcard.pageobjects.FlexCardState;
import utam.omnistudio.core.pageobjects.FlexCard;
import utam.omnistudio.flexcard.pageobjects.Element;
import java.util.List;
import utam.flexipage.pageobjects.RecordHomeTemplateDesktop2;
import utam.global.pageobjects.RecordHomeFlexipage2;
import utam.omnistudio.flexcard.pageobjects.OutputField;

public class FlexcardTest extends SalesforceWebTestBase {

    private final TestEnvironment testEnvironment = getTestEnvironment("sandbox44");

    @BeforeTest
    public void setup() {
        setupChrome();
        login(testEnvironment, "home");
    }

    private FlexCard goDirectlyToFlexcard() {
        getDriver().get(YOUR_FLEXCARD_EMBEDDED_RECORD_PAGE_URL);
        RecordHomeFlexipage2 recordHome = from(RecordHomeFlexipage2.class);
        FlexCard flexcard = recordHome.getDecorator().getEventBroker()
                .getGeneratedTemplate(RecordHomeTemplateDesktop2.class)
                .getComponent2("runtime_omnistudio_flexcard")
                .getContent(FlexCard.class);

        return flexcard;
    }

    @Test
    public void testFlexcard() throws InterruptedException {
        FlexCard flexcard = goDirectlyToFlexcard();
        flexcard.waitForVisible();
        FlexCardState state = flexcard.getFlexCardStates().get(0);
        List<Element> elements = state.getElements();
        String label = elements.get(0).getOutputField().getLabel().getText();
        Assert.assertEquals(label, "Result", "The label is not correct");
    }

    @AfterTest
    public void tearDown() {
        quitDriver();
    }
}
```