---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82d1c6bc263214d3888194929883a29e3f6f323db287ae08de55ec5cb9dba82b
title: Sicherheit in der Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_security.md
canonical_url: https://help.tableau.com/current/online/de-de/to_security.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60cba53516ec657ee4dbdf897914b49fbb12e230dd352afca120bf74874efc5e
description: Overview of security features in Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Sicherheit in der Cloud

Tableau ist sich darüber im Klaren, dass Daten zu den strategisch wichtigsten Informationen einer Organisation zählen. Die Sicherheit und der Schutz der Daten unserer Kunden hat für uns allerhöchste Priorität. Mit den unternehmensweiten Sicherheitsfunktionen von Tableau werden die betriebliche Sicherheit, die Benutzersicherheit, die Anwendungssicherheit und die Netzwerksicherheit verwaltet.

Weitere Informationen finden Sie in folgenden Ressourcen auf der Tableau Website ([https://www.tableau.com](https://www.tableau.com)):

- White Paper [Tableau Cloud – Sicherheit in der Cloud](http://www.tableau.com/de-de/learn/whitepapers/tableau-online-security-cloud)
- [Tableau Cloud-Tipps: Eine Sicherheits-Checkliste zum Veröffentlichen von Daten in der Cloud](https://www.tableau.com/de-de/about/blog/2016/3/tableau-online-tips-4-things-consider-when-publishing-data-cloud-51950)

Wenn Sie sich bei Tableau Cloud mit TableauID-Anmeldeinformationen anmelden, können Sie sich mit diesen auch auf der Tableau-Website anmelden.

## Betriebliche Sicherheit

Die Tableau Cloud\-Sicherheitinfrastruktur wird in einem SAS-70-kompatiblen Rechenzentrum gehostet, das etliche Kontrollen und Sicherheitsmaßnahmen für die Kundendaten bereitstellt.

Ihre Daten gehören Ihnen, auch wenn Sie in Tableau Cloud gespeichert werden. Es haben nur von Ihnen autorisierte Benutzer Zugriff auf die in Tableau Cloud gespeicherten Daten und Arbeitsmappen – die Mitarbeiter von Tableau und andere Tableau-Kunden haben keinen Zugriff.

Tableau hat Zugriff auf Kennzahlen, die die Systemauslastung, den Kontostatus und die Leistung betreffen, und diese Metriken werden unter Umständen überwacht.

## Benutzersicherheit

Die einzigen Personen, die Zugriff auf Ihre Site und Inhalte haben, sind die Benutzer, die Site-Administratoren oder Cloud-Administratoren explizit hinzufügen. Wenn ein Benutzer in Ihrem System nicht mehr autorisiert ist, entfernen Sie einfach das Benutzerkonto dieser Person, um den Zugriff auf Tableau Cloud und Ihre Inhalte werden dort gespeichert.

Tableau Cloud erzwingt ein 2-stündiges Zeitüberschreitungslimit für Benutzersitzungen im Leerlauf. Dies bedeutet, dass sich Benutzer neu authentifizieren müssen, nachdem sie Tableau Cloud 2 Stunden lang nicht verwendet haben. Das Zeitüberschreitungslimit für den Leerlauf einer Sitzung ist eine Systemeinstellung, die nicht geändert werden kann.

### Tableau-Konto

Ihr Tableau-Konto bietet eine sichere, einheitliche Authentifizierung für die Website und die Dienste von Tableau.

Einige der Sicherheitsfeatures von Tableau-Konten sind:

- Die Benutzeranmeldung wird durch HTTPS gesichert.
- Die Konten werden nach wiederholten fehlgeschlagenen Anmeldeversuchen für eine gewisse Zeit gesperrt.
- Die Konten werden mithilfe der E-Mail-Adresse des Benutzers überprüft, um die Identität nachzuweisen.
- Kennwörter werden unter Verwendung des kryptografischen Schutzes gespeichert. Tableau-Mitarbeiter und -Auftragnehmer haben keinen Zugriff auf Kennwörter in Klartext.
- Die Multi-Faktor-Authentifizierung (MFA) kann für Konten aktiviert werden, die die Tableau-Authentifizierung verwenden.

Tableau Cloud-Site-Administratoren und Cloud-Administratoren haben die Möglichkeit, den Identitätsanbieter Ihres Unternehmens zu verwenden, um die Kontrolle und den Komfort der Benutzer zu erhöhen. Weitere Informationen finden Sie unter [Authentifizierung](https://help.tableau.com/current/online/de-de/security_auth.htm) und [Authentifizierung in Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_auth.htm).

### Rollen und Berechtigungen

Eine Rolle ist ein Satz von Berechtigungen, die auf ein Projekt, eine Arbeitsmappe, eine Ansicht oder eine Datenquelle angewendet werden, um die Benutzerinteraktion zu verwalten. Es stehen etliche Berechtigungen für die Ansicht, das Erstellen, Bearbeiten, Ändern, Löschen usw. der einzelnen Objekte zur Verfügung.

## Netzwerksicherheit

**Wichtig:** Ab Version 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) und Juni 2025 (Tableau Cloud) verwendet Tableau OpenSSL 3.4.x und Level-2-Sicherheit.Level-2-Sicherheit erfordert Schlüssel mit 2048 Bit oder mehr.Vorhandene Level-1-Sicherheitsschlüssel funktionieren dann nicht mehr, und Sie müssen ein neues Schlüsselpaar generieren und bereitstellen.Wenn Sie wie empfohlen Schlüssel mit einer Länge von mindestens 2048 Bit generiert haben, ist keine Aktion erforderlich.Weitere Informationen zum Generieren von Schlüsseln finden Sie unter [Generieren eines SSL-Schlüssels](https://help.tableau.com/current/server/de-de/ssl_cert_create.htm#generate-a-key) in der Serverhilfe.

Die gesamte Kommunikation zwischen den Benutzern und Tableau Cloud wird für die sichere Datenübertragung mit SSL verschlüsselt. Tableau Cloud unterstützt TLS 1.2 und höher. Weitere Informationen zur TLS-Unterstützung erhalten Sie in der [Tableau-Community](https://community.tableau.com/s/question/0D54T00000C5Q4mSAF/important-as-of-january-18th-2019-tableau-online-will-only-support-encrypted-connections-over-tls-12). Verschiedene Verschlüsselungstechniken gewährleisten die Sicherheit vom Browser über die Serverschicht bis zum Repository und zurück. Darüber hinaus unterstützt Tableau Cloud nach der Migration zu [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) von Salesforce nicht mehr HTTP/1.0. Kunden müssen für eine verbesserte Leistung und Sicherheit HTTP/1.1 oder höher verwenden. Außerdem verfügt Tableau über etliche integrierte Sicherheitsmechanismen, um Spoofing, Hijacking und SQL-Injection-Angriffe zu verhindern, und Tableau testet und regagiert aktiv durch die Herausgabe monatlicher Updates auf neue Bedrohungen.

## Anwendungssicherheit

Die Tableau Cloud\-Umgebung wird in einer Konfiguration mit mehreren Instanzen gehostet, wodurch einzelne Benutzer, Daten und kundenübergreifende Metadaten voneinander getrennt werden.

### E-Mail Benachrichtigungen

Tableau setzt domänenbasierte Nachrichtenauthentifizierung, Berichterstellung und Konformität (DMARC) ein, um die E-Mail-Sicherheit zu verbessern. DMARC, ein E-Mail-Validierungssystem, das sowohl Absender als auch Empfänger von E-Mails vor Spam, Phishing und Spoofing schützt, arbeitet mit den Protokollen SPF (Sender Policy Framework) und DKIM (DomainKeys Identified Mail), um E-Mail-Server anzuweisen, wie sie mit nicht authentifizierten E-Mails umgehen sollen. DMARC hilft beispielsweise dabei, nicht autorisierte Absender daran zu hindern, E-Mails zu senden, die fälschlicherweise behaupten, von Tableau zu stammen. Auf diese Weise werden Benutzer geschützt, während die E-Mail-Benachrichtigungen von Tableau vertrauenswürdig sind und zuverlässig zugestellt werden.

DMARC ist standardmäßig für alle E-Mail-Benachrichtigungen von Tableau aktiviert, einschließlich Tableau Cloud Manager- und Site-Einladungen, Metriken, datengesteuerten Warnungen, Aktualisierungsfehlern usw.

## Datensicherheit

Tableau Cloud schließt aus, dass VPNs oder Tunnel für Ihre Unternehmensstruktur implementiert werden müssen. Viele Datenquellen können als Extrakte erfasst und dann regelmäßig aktualisiert werden. Zur Verwendung der automatischen Aktualisierungsfunktion müssen Sie die Anmeldeinformationen in die Verbindungsinformationen für die Datenquelle einbetten. Bei Google- und Salesforce.com-Datenquellen können Sie die Anmeldeinformationen in Form von OAuth 2.0-Zugangstoken einbetten.

Sie können die Sicherheit für Ihre Arbeitsmappen und Datenquellen erhöhen, indem Sie Benutzer- und Datenquellenfilter hinzufügen. Außerdem bietet Tableau die Funktion "Benutzerfilter", mit der die Datensicherheit auf Zeilenebene durch Verwendung des Benutzernamens, der Gruppe oder des vollständigen Namens des aktuellen Benutzers aktiviert wird. Mithilfe von Benutzerfiltern können Sie Filter für Ihre Daten festlegen, die auf der Identität der Person basieren, der die Daten angezeigt werden. Auf diese Weise kann der "Western Sales Director" beispielsweise die Verkaufsergebnisse für " West" einsehen, aber nicht für andere Regionen. Die Benutzerfilter werden festgelegt, wenn Sie Arbeitsmappen und Datenquellen aus Tableau Desktop veröffentlichen.

Informationen zu den Alternativen, die Sie für die Implementierung von Sicherheit auf Zeilenebene in Tableau verwenden können, finden Sie unter [Übersicht über Optionen für Sicherheit auf Zeilenebene in Tableau](https://help.tableau.com/current/online/de-de/rls_options_overview.htm).

### HIPAA-Konformität

Tableau Cloud ist im Einklang mit dem Health Information and Portability Accountability Act (HIPAA) und kann auf eine HIPAA-konforme Weise bereitgestellt werden, um die Anforderungen von Benutzern aus den Bereichen Gesundheitswesen und Life Sciences zu erfüllen. Weitere Informationen finden Sie in dem Whitepaper „Tableau Cloud and the HIPAA Security Rule“ (Tableau Cloud und die HIPAA-Sicherheitsvorschrift) auf der Website [Salesforce Trust | Compliance](https://compliance.salesforce.com/en/services/tableau).

### PCI-DSS-Konformität

Tableau Cloud erfüllt die Anforderungen gemäß PCI-DSS 4.0 (Payment Card Industry Data Security Standard). Die Konformität mit PCI-DSS in Tableau basiert auf dem Modell der geteilten Verantwortung. Dieses Modell erfordert, dass sowohl Tableau Cloud, der Dienstanbieter, als auch Kunden ihrer eigenen Verantwortung im Rahmen dieses Modells nachkommen, damit die Umgebung vollständig PCI-DSS-konform ist. Weitere Informationen über das Engagement und die Verantwortlichkeiten von Tableau Cloud sowie die wichtigsten Überlegungen, die Sie im Rahmen des Modells der geteilten Verantwortung anstellen müssen, um vollständig konform zu sein, finden Sie in dem Blogbeitrag [Keep Payment and Cardholder Data Secure with PCI-DSS Compliance for Tableau Cloud](https://www.tableau.com/de-de/blog/tableau-cloud-pci-dss-compliant) (Sichere Zahlungs- und Karteninhaberdaten mit PCI-DSS-Konformität für Tableau Cloud) und im „Tableau Cloud PCI DSS White Paper (EN)“ auf [der Salesforce Trust | Compliance](https://compliance.salesforce.com/en/services/tableau)Website.

## Datenspeicherort

Tableau Cloud wird auf [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) von Salesforce gehostet.

Tableau Cloud ist so strukturiert, dass Sie die Region auswählen können, in der Ihre Site und deren Daten gespeichert werden. Als Neukunde können Sie während der Site-Einrichtung eine der folgenden Regionen auswählen: 

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="2">Gebiet</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Region</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asien</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="6">Asien-Pazifik</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Australien</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Indien</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Indonesien</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Japan</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Singapur</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Südkorea</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Europa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Deutschland</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Schweiz</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vereinigtes Königreich</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Nordamerika</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kanada</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Quebec</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">USA – Osten</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Virginia</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">USA – Westen</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Oregon</td></tr></tbody></table>

Bei Bedarf können Sie Ihre bestehende Site über den Site-Migrationsprozess in eine andere Region migrieren. Wenden Sie sich an Ihren Kundenbetreuer von Tableau, um diese Änderung zu beantragen.

Ihre Site wird regelmäßig in der ausgewählten Region gesichert. Sie können den Standort Ihrer Site überprüfen, indem Sie sich bei Tableau Cloud anmelden, auf den Hostnamen am Anfang der URL achten und ihn dann mit der Spalte **Site-Standort** unter [IP-Adressen für die Autorisierung des Datenanbieters](https://help.tableau.com/current/online/de-de/to_keep_data_fresh.htm#safelist) vergleichen. Beispielsweise entsprechen URLs, die mit **10ax**, **10ay**, **10az**, **us-west-2b** oder **prod-uswest-c** beginnen, der Region USA Westen – Oregon. Daten, die zu einer Site in der Region "USA Westen – Oregon" gehören, werden in Oregon gespeichert und gesichert.

- Informationen zum Anfordern einer neuen Site finden Sie auf der [Tableau Cloud](https://www.tableau.com/de-de/products/cloud-bi)\-Produktseite.
- Weitere Informationen zum Wartungsplan für Tableau Cloud finden Sie unter [Tableau Cloud-Systemwartung](https://help.tableau.com/current/online/de-de/to_maintenance_schedule.htm).

## Siehe auch

[Halten Sie Ihre Daten aktuell](https://help.tableau.com/current/online/de-de/to_keep_data_fresh.htm#tableau-online-ip-addresses-for-data-provider-authorization)

[OAuth-Verbindungen](https://help.tableau.com/current/online/de-de/protected_auth.htm)

[Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm)

[Funktionsweise der SAML-Authentifizierung](https://help.tableau.com/current/online/de-de/saml.htm)

[Benutzerfilterung](https://help.tableau.com/current/pro/desktop/de-de/help.htm#publish_userfilters.htm) (Tableau-Hilfe)