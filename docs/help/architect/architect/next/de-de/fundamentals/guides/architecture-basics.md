---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 5d91321f19e52c084fa50b53303ab4afd633a16fe7f6fe0d8bd91b57d70221f3
title: Architekturgrundlagen
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/fundamentals/guides/architecture-basics.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/architecture-basics.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 56abcb84eca7c094b46fc4e1dc429ca4979a25715d02d090245b5b7aa2133a37
products:
  - Fundamentals
  - Architect Site Content Repo
updated_at: 2022-08-01T00:00:00Z
---
# Einführung

Die Salesforce Customer 360 Platform bietet jeder einzelnen Salesforce-Mandanteninstanz (auch als "Organisation" bezeichnet) eine leistungsstarke mandantenfähige [metadatengestützte Architektur](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/platform-multitenant-architecture). Dieses grundlegende Dokument zur Architektur bietet einen Überblick über die Bereiche, in denen die zugrunde liegende Architektur der Salesforce Platform eine wichtige Überlegung für die Architekturen der auf der Plattform basierenden Lösungen darstellt.

Beim Entwerfen von Architekturen auf Salesforce Platform sind drei wichtige Bereiche zu verstehen:

- [Transaktionen](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/architecture-basics#transaktionen)
- [Metadaten im Vergleich zu Daten](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/architecture-basics#metadaten-im-vergleich-zu-daten)
- [Plattform-APIs](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/architecture-basics#plattform-apis)

## Transaktionen

Auf der Salesforce Platform kann eine Transaktion durch Codeausführung und/oder einen Datenbankvorgang instanziiert werden. Eine grundlegende Kompetenz für die Salesforce-Architektur besteht darin, zu verstehen, wie die Plattform Transaktionen für Mandanten definiert und steuert. Um Ressourcen für alle Mandanten zu verwalten, legt Salesforce für jeden Mandanten Obergrenzen fest, die auf Transaktions- und Organisationsbasis berechnet werden.

Auf Transaktionsebene legt Salesforce [Obergrenzen für die](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) Ausführung fest, um sicherzustellen, dass einzelne Instanzen der Codeausführung und Datenbanktransaktionen gemeinsam genutzte Rechenressourcen nicht monopolisieren. Auf organisationsweiter Ebene legt Salesforce Obergrenzen auf der Grundlage der [Edition und des Funktionstyps](https://help.salesforce.com/s/articleView?id=sf.overview_limits_general.htm&type=5) fest. Organisationsweite Obergrenzen umfassen auch eine fortlaufende Berechnung der API-Nutzung für alle Transaktionen in der Organisation, für die [API-Obergrenzen](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm) gelten.

Sehen wir uns zwei wichtige Teile von Transaktionen auf der Salesforce Platform genauer an: Ausführungskontext und Datenbankmanipulation.

### Ausführungskontext

Salesforce berechnet Transaktionsobergrenzen anhand des Konzepts des [Ausführungskontexts](https://trailhead.salesforce.com/content/learn/modules/apex_basics_dotnet/execution_context). Es ist wichtig zu wissen, dass dies bei Salesforce-Anwendungen nicht ausschließlich für die Ausführung von benutzerdefiniertem Code in einer einzelnen Salesforce-Organisation gilt. Der Ausführungskontext basiert auf dem Plattform-Laufzeitmodul und dem gesamten Code, der dem Laufzeitmodul für einen bestimmten Mandanten zur Verfügung steht. Das bedeutet, dass benutzerdefinierter Code, der in der Organisation eines Mandanten definiert ist, Code aus Paketen, die in dieser Organisation installiert sind, sowie Code, der in Salesforce Platform-Services enthalten ist, eine Transaktion instanziieren können. Die Plattform unterscheidet zwischen verschiedenen Apex Code-Typen und berechnet anhand dieser Unterschiede Obergrenzen.

Weitere Informationen zu [Apex Transaktionsobergrenzen](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) finden Sie im Apex Developer Guide.

### Datenbankmanipulation

Wenn eine Transaktion Datenbankmanipulationen beinhaltet, wird in einer integrierten [Ausführungsreihenfolge](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_order_of_execution.htm) das Verhalten der verschiedenen Teile der Konfiguration und des Codes Ihrer Organisation festgelegt. Ein Schlüssel zum Verständnis der richtigen Verwendung der Ausführungsreihenfolge in Ihren Salesforce-Anwendungen besteht darin, die zuverlässige Datenintegrität zu verstehen, die dieses Verhalten für Ihre Salesforce-Anwendungen bietet.

<a href="https://architect.salesforce.com/ns-assets/legacy/salesforce-order-of-execution-diagram.png" target="_blank">
    <image style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem" src="https://architect.salesforce.com/ns-assets/legacy/salesforce-order-of-execution-diagram.png" alt="Salesforce Order of Execution Diagram">
</a>

Die Plattform stellt Kontextvariablen für den Status von Datenbankvorgängen in Form von [Auslöserkontextvariablen](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_context_variables.htm) zur Verfügung. Es ist wichtig zu wissen, dass diese Auslöserkontextvariablen den Laufzeitstatus für alle Datenbanktransaktionen in der Salesforce-Organisation beschreiben, unabhängig davon, ob in dieser Organisation benutzerdefinierte Apex-Auslöser definiert wurden. Sie sind für deklarative Tools wie Salesforce Flow verfügbar.

In Salesforce werden die Daten erst übernommen (und auch die Datentransaktionen werden nicht abgeschlossen), nachdem das in der Ausführungsreihenfolge beschriebene endgültige Verhalten _nach dem_ Auslösen erfolgreich abgeschlossen wurde. Dies bedeutet, dass alle fatalen Fehler oder disqualifizierenden Verhaltensweisen während einer Datentransaktion, die in _vorherigen_ Kontexten oder _nachherigen_ Kontexten auftreten, dazu führen, dass die Plattform alle Datenvorgänge innerhalb der Transaktion zurücksetzt. Angeforderte Änderungen an Datensatzdaten werden nicht in die Datenbank übernommen und es wird keine Logik nach dem Commit ausgeführt. (Apex stellt [Datenbankmethoden zur](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_transaction_control.htm) Verfügung, um Speicherpunkte und das Rollback-Verhalten genauer steuern zu können.)

Ein wichtiges Anti-Pattern, das in Ihrer Salesforce-Architektur vermieden werden sollte, ist der Versuch, die integrierte Ausführungsreihenfolge der Plattform zu verkürzen oder zu ersetzen.

Einen genaueren Einblick in die Logik hinter diesen integrierten Verhaltensweisen zur Datenintegrität finden Sie unter [Innen und Außen: Transaktionen](https://engineering.salesforce.com/inside-and-out-transactions-b9535faa5924) im Salesforce Engineering-Blog.

## Metadaten im Vergleich zu Daten

Wenn Sie auswählen, wie Sie eine Salesforce-Organisation anpassen und erweitern, ist es wichtig, zu verstehen, was als Daten und was als Metadaten aus Sicht der Salesforce Platform betrachtet wird. Einen detaillierten Einblick in die zugrunde liegende Architektur hinter dieser Unterscheidung von Daten/Metadaten erhalten Sie im Grundlagendokument zur [Plattform-Mandantenarchitektur](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/platform-multitenant-architecture#die-plattformdatenebene).

Diese Unterscheidung wirkt sich auf viele Aspekte des Entwicklungslebenszyklus Ihrer Anwendung aus, beispielsweise: ob ein Artefakt in [Sandbox-Entwicklungsumgebungen](https://help.salesforce.com/s/articleView?id=sf.create_test_instance.htm&type=5) kopiert wird oder nicht, wie es in andere Umgebungen migriert werden kann und ob es Teil eines [Pakets](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/sharing_apps.htm) sein kann.

Die folgende Tabelle bietet einen schnellen Vergleich der Leistung von Daten im Vergleich zu Metadaten, da sie sich auf wichtige Teile des Anwendungslebenszyklus bezieht:

<table>
    <tbody>
        <tr>
            <th scope="colgroup" colspan="1">Verhalten</th>
            <th scope="colgroup" colspan="1">Daten</th>
            <th scope="colgroup" colspan="1">Metadata</th>
        </tr>
        <tr>
            <td>Aus der Produktion in Sandbox-Umgebungen kopiert</td>
            <td>Nein*</td>
            <td>Ja</td>
        </tr>
        <tr>
            <td>Migrieren nach Metadaten-API</td>
            <td>Nein</td>
            <td>Ja**</td>
        </tr>
        <tr>
            <td>Migrieren nach Datenladevorgang</td>
            <td>Ja</td>
            <td>Nein</td>
        </tr>
        <tr>
            <td>Kann in Pakete aufgenommen werden</td>
            <td>Nein</td>
            <td>Ja**</td>
        </tr>
        <tr>
            <td>Wird auf Datenspeicherobergrenzen angerechnet</td>
            <td>Ja</td>
            <td>Nein</td>
        </tr>
        <tr>
         <td colspan="3">* Vollständige und Teilkopie-Sandbox-Instanzen ermöglichen den Abgleich von Daten aus der Produktion.<br/>** Einige Metadatentypen sind nicht für die Verwendung mit der Metadaten-API und/oder Paketen verfügbar. Ausnahmen finden Sie im <a href=https://developer.salesforce.com/docs/metadata-coverage>Bericht zur Metadatenabdeckung</a>.</td>
        </tr>
    </tbody>
</table>

Manchmal ist dieser Unterschied ziemlich offensichtlich. Beispielsweise sind einzelne Datensätze in einer Salesforce-Organisation Daten. Bei den verschiedenen [sObjects](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_SObjects.htm) in einer Organisation handelt es sich um Metadaten.

Unterscheidungen können komplexer sein, wenn es um Organisationskonfigurationsfunktionen geht. Ein wichtiges Beispiel ist "[Benutzerdefinierte Einstellungen](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_customsettings.htm)" im Vergleich zu "[Benutzerdefinierte Metadatentypen](https://help.salesforce.com/s/articleView?id=sf.custommetadatatypes_about.htm&type=5)". Mit diesen beiden Funktionen können Sie Informationen in einer Organisation konfigurieren, sodass sie zur Laufzeit einfach verfügbar sind und auf ähnliche Weise wie Datenbankdatensätze bearbeitet und verwaltet werden können. Beide Funktionen sollen lose gekoppelte, hochflexible Designmuster in Code und Automatisierung ermöglichen. Benutzerdefinierte Einstellungen werden jedoch in einer Organisation als Daten und benutzerdefinierte Metadatentypen als Metadaten gespeichert.

Sie können bestimmen, ob es sich bei etwas um Metadaten handelt, indem Sie sehen, ob es im [Bericht zur Metadatenabdeckung](https://developer.salesforce.com/docs/metadata-coverage) angezeigt wird. In diesem Bericht werden Sie auch über wichtige Entwicklungs- und Bereitstellungsverhaltensweisen für einen bestimmten Metadatentyp informiert.

## Plattform-APIs

Es gibt viele [Salesforce Platform-APIs](https://help.salesforce.com/s/articleView?id=sf.integrate_what_is_api.htm&type=5). Salesforce Platform-APIs unterstützen unterschiedliche Datenformate und Protokolle, verschiedene Vorgangstypen und Zeiteinteilungen. Einige APIs ermöglichen Ihnen die Interaktion mit den Daten in einer Salesforce-Organisation, während andere Interaktionen mit den Metadaten in einer bestimmten Organisation unterstützen. Einige APIs wurden speziell für die Verarbeitung [großer Transaktionsvolumen](https://developer.salesforce.com/docs/atlas.en-us.api_asynch.meta/api_asynch/asynch_api_intro.htm) entwickelt, andere nicht. Salesforce aktualisiert die Versionsnummer für _alle_ Salesforce Platform-APIs mit jeder Version.

Ein wichtiger Teil einer soliden Anwendungsarchitektur besteht darin, sicherzustellen, dass Anwendungsentwickler für einen bestimmten Anwendungsfall [die richtige API](https://help.salesforce.com/s/articleView?id=sf.integrate_what_is_api.htm&type=5) (und API-Version) verwenden. Sie müssen die integrierten [API-Obergrenzen](https://developer.salesforce.com/docs/atlas.en-us.salesforce_app_limits_cheatsheet.meta/salesforce_app_limits_cheatsheet/salesforce_app_limits_platform_api.htm) für Ihre Salesforce-Organisationen berücksichtigen, von denen viele durch die Edition und die Funktionsaktivierung bestimmt werden. Die Salesforce Platform-APIs unterstützen [die abwärtskompatible](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_support_policy.htm) Nutzung. Das bedeutet, dass Implementierungen mit einer bestimmten Version stabil und konsistent ausgeführt werden sollten, selbst wenn neue API-Versionen veröffentlicht werden. Wenn Sie neue oder geänderte Funktionen aus einer neuen API-Version integrieren möchten, müssen Sie Ihre Anwendung möglicherweise neu faktorisieren, bevor Sie Verweise auf die neue API-Version aktualisieren.

Die vielen verschiedenen Salesforce Platform-APIs und die Geschwindigkeit der Salesforce-API-Versionen erhöhen den Lebenszyklus von Anwendungen, die Salesforce-APIs verwenden, erheblich. Sie müssen regelmäßige Auswertungen der Salesforce Platform-API-Referenzen in Ihren Anwendungen planen und geplante API-Wartungszyklen priorisieren, damit Anwendungen vorhersehbar und ordnungsgemäß ausgeführt werden.
