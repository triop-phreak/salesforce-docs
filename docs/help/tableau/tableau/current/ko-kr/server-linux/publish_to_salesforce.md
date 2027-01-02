---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1497882018c198aaca7d8585a42f838c6cb5ff8b5713dea446bc6aa23d798a2f
title: Salesforce에 뷰 게시
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7423f25011943aa579f7c0e24bb88daaab916df5f3fb47f6b5c25690ed1caa6
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Salesforce에 뷰 게시

CRM Analytics 앱 또는 Salesforce Lightning 페이지에 뷰를 게시하여 Tableau Cloud 또는 Tableau Server의 뷰를 Salesforce 에코시스템으로 직접 가져올 수 있습니다.

자세한 내용은 Salesforce 도움말에서 [CRM Analytics에 Tableau 콘텐츠 게시](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=ko_KR&type=5)를 참조하십시오.

## 필수 요건

Salesforce 도움말에서 필요한 라이선스, 계정 설정 및 사용 권한을 포함한 [전제 조건](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5)의 전체 목록을 참조하십시오.

## Salesforce에 뷰 게시

대시보드, 시트 및 스토리를 포함하여 1개 이상의 뷰를 선택합니다. 그런 다음 CRM Analytics 앱 목록에서 편집 또는 관리 권한이 있는 대상을 선택합니다.

1. Salesforce에 게시할 뷰를 선택합니다.

**참고**: 한 번에 최대 25개의 뷰를 선택하여 Salesforce에 게시할 수 있습니다.

3. 동작에 대해 Salesforce에 게시를 선택합니다.
4. 게시에 사용하려는 Salesforce 자격 증명을 선택합니다.
5. 게시할 대상 앱을 선택합니다. 로그인한 Salesforce 사용자로 편집하거나 관리할 수 있는 앱만 표시됩니다.
  
![선택할 수 있는 앱 목록이 표시된 Salesforce에 게시 대화 상자.](/tableau/current/ko-kr/server-linux/ko-kr/Img/publish-to-salesforce-dialog.png)  
9. 게시를 클릭합니다.

## Salesforce의 게시된 뷰를 볼 수 있는 사용자

Salesforce에 뷰를 게시하면 선택한 CRM Analytics 앱 또는 Lightning 페이지에 액세스할 수 있는 모든 사용자가 콘텐츠가 있다는 것을 볼 수 있습니다. 그러나 기존 Tableau 사용 권한으로 로그인한 사용자만 뷰를 볼 수 있습니다.