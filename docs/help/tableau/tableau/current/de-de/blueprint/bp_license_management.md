---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a38b2cca206bd5aab6b933c73dcf618499accfb54eced4d29f6685c80f354cb
title: Tableau-Lizenzverwaltung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_license_management.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_license_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e44b8cec9591a9c95faab1121962cd2c9c5c298be5882124e488b1cd1e7a053f
description: Blueprint guidance on managing role-based Tableau licenses, including LBLM and grant role on sign-in.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau-Lizenzverwaltung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Nach dem Erwerb rollenbasierter Lizenzen können Sie diese gemäß der Softwarelizenzierungsverfahren Ihres Unternehmens zur Zuordnung neuer Tableau-Benutzer, zur Änderung der Tableau-Lizenzebenen bei Zunahme analytischer Fertigkeiten und zur Rücknahme verfügbarer Tableau-Lizenzen, wenn jemand das Unternehmen verlässt, nutzen. Login-basierte Lizenzverwaltung und Zuweisung einer Rolle bei der Anmeldung sind in Tableau Server und Tableau Cloud verfügbar.

Mit dem [Kernlizenzmodell](https://help.tableau.com/current/server/de-de/license_product_keys.htm#corebased-license-model) können Creator-Anwender LBLM nicht nutzen. Durch Verknüpfung rollenbasierter Lizenzen mit einer Kernlizenz erhalten zugewiesene Creator-Anwender die Möglichkeit, Desktop und Prep durch Anmeldung auf einem Server (LBLM) zu aktivieren. Wenn Sie das Kernlizenzmodell nutzen möchten, wenden Sie sich bitte an Ihren zuständigen Tableau-Vertreter.

## Login-basierte Lizenzverwaltung

Mit der Login-basierten Lizenzverwaltung können Sie die Lizenzierung für Benutzer mit Creator-Rollen auf Tableau Server und Tableau Cloud verwalten. Benutzer mit Explorer- oder Viewer-Rolle können diese Funktion nicht verwenden. Wenn Sie rollenbasierte Abonnements mit Tableau Server oder Tableau Cloud verwenden, können Sie die Lizenzverwaltung mittels Login-basierter Lizenzverwaltung vereinfachen, damit Sie keine separaten Produktschlüssel für Tableau Desktop und Tableau Prep Builder mehr benötigen. Sie müssen nur einen oder mehrere Produktschlüssel für lokale Tableau Server verwalten, oder im Fall von Tableau Cloud brauchen Sie gar keine Produktschlüssel zu verwalten. Weitere Informationen finden Sie unter „Login-basierte Lizenzverwaltung“ ([Tableau Server](https://help.tableau.com/current/server/de-de/license_lblm.htm) | [Tableau Cloud](https://help.tableau.com/current/online/de-de/license_lblm.htm)).

Hinweis: Login-basierte Lizenzverwaltung ist die Standardoption für Lizenzverwaltung und -aktivierung für Tableau Cloud. Wenn Tableau Desktop in einer lokalen Umgebung mit Tableau Server genutzt wird, erfordert die Login-basierte Lizenzverwaltung einen speziell dafür aktivierten Produktschlüssel. Wenn Ihr Tableau Server nicht für Login-basierte Lizenzverwaltung aktiviert ist, wenden Sie sich an Ihren zuständigen Tableau-Vertreter, um einen speziellen Produktschlüssel zu erhalten, der für Login-basierte Lizenzverwaltung aktiviert ist.

## Zuweisen von Rollen bei der Anmeldung

Ab Version 2020.3 gibt das Zuweisen von Rollen bei der Anmeldung einem Administrator die Möglichkeit, alle Personen eines Unternehmens auf schnelle Weise einer bestimmten Site hinzuzufügen, ohne die entsprechende Rolle (Creator, Explorer, Viewer) kennen oder sie zuordnen zu müssen. Stattdessen wird der Gruppe, zu der der jeweilige Benutzer gehört, eine Mindestrolle zugewiesen. Solange sich Mitglieder dieser Gruppe nicht tatsächlich anmelden, verfügen Sie nicht über Lizenzen. Die Mindestrolle wird anhand der Reihenfolge der Anmeldung gewährt. Weitere Informationen finden Sie unter „Lizenz beim Anmelden gewähren“ ([Tableau Server](https://help.tableau.com/current/server/de-de/grant_role.htm) | [Tableau Cloud](https://help.tableau.com/current/online/de-de/grant_role.htm))

Das Zuweisen von Rollen bei der Anmeldung bietet folgende Vorteile:

- Alle potenziellen Benutzer des Unternehmens lassen sich auf schnelle Weise hinzufügen.
- Benutzer müssen keine Lizenzen mehr anfordern, sodass keine Engpässe für den Administrator entstehen.
- Es werden nur Plätze oder Lizenzen genutzt, die tatsächlich durch Anmeldung aktiviert werden.
- Die Kompatibilität mit neuen und vorhandenen Gruppen ist gewährleistet.
- Es wird Zeit eingespart, da weniger Einzellizenzanforderungen bearbeitet werden müssen.
- Es entstehen Synergien mit der Login-basierten Lizenzverwaltung für eine vereinfachte Creator-Lizenzverwaltung.
- Der Übergang von einem älteren oder Kernlizenzierungsmodell zur rollenbasierten Lizenzierung wird vereinfacht.

BEST-PRACTICE-EMPFEHLUNGEN:

- Führen Sie Lizenzänderungen vor der Aktivierung des Features zum Zuweisen von Rollen bei der Anmeldung durch, z. B. wenn Sie Lizenzen für Benutzer aufheben möchten, die sich noch nie angemeldet haben. Die vorhandenen Site-Rollen eines Benutzers ändern sich durch Aktivierung dieses Features nicht bzw. erst dann, wenn er sich anmeldet. Nach der Aktivierung können Mitglieder der Gruppe nicht auf eine geringere Rolle und auch nicht auf eine Rolle ohne Lizenz zurückgestuft werden. Dazu müssen sie zuerst aus der Benutzergruppe entfernt werden.
- Benutzer mit Abonnements sollten lizenziert bleiben. Wenn Benutzer mit Abonnements für Tableau-Dashboards vorhanden sind, die sich aber nicht bei Tableau anmelden, macht dieses Feature die Abonnements unwirksam. Wir empfehlen, dass diese Mitarbeiter weiter lizenziert bleiben (dies kann eine höhere Stelle sein), damit sie weiter die benötigten Daten erhalten, auch wenn sie sich selten oder gar nicht anmelden.
- Ermöglichen Sie Zugriff für jedermann. Für die ersten Schritte mit Tableau empfehlen wir, alle potenziellen Benutzer als nicht lizenzierte Benutzer mit Tableau arbeiten zu lassen. Auf diese Art und Weise hat jeder Benutzer sofortigen Zugriff bei optimierter Nutzung. Sie können die Nutzung von Tableau immer wieder über die Gruppenmitgliedschaft prüfen und gegebenenfalls die Anzahl der Lizenzen nach Bedarf erhöhen.