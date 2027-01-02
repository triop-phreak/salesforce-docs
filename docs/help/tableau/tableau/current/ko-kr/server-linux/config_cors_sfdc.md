---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2afef9c8ca954b3263c173240518451c800f691decfd486391eccccad18116aa
title: Salesforce.com에서 Tableau Server의 Einstein Discovery 통합에 대한 CORS 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/config_cors_sfdc.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e02862708671f368c652c64d9435fe3db0fb0ae206b0574231603b3b0a7826fb
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Salesforce.com에서 Tableau Server의 Einstein Discovery 통합에 대한 CORS 구성

버전 2021.1.0에는 Einstein Discovery 예측을 Tableau 대시보드로 통합할 수 있는 기능이 추가되었습니다. Einstein Discovery 대시보드 확장 프로그램을 사용하여 이 통합을 수행할 수 있습니다. 이 통합의 필수 요건은 Salesforce 조직에서 Tableau CRM을 호스팅하고 사용할 모델 및 예측을 포함하는 CORS(Cross-Origin Resource Sharing)를 구성하는 것입니다.

이 절차에서는 Salesforce.com 조직의 관리자로 이 구성을 수행하는 방법에 대해 설명합니다. CORS에 대한 자세한 내용은 Salesforce 설명서 [Salesforce CORS 허용 목록 구성](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm)을 참조하십시오.

## Einstein Discovery에 대한 CORS 구성

**참고:** 이 절차에서는 Salesforce Lightning의 프로세스를 문서화합니다. 기존 인터페이스를 사용하는 경우 탐색이 다를 수 있지만 구성은 동일합니다.

1. Salesforce.com 개발자 계정에 로그인하고 오른쪽 위에 있는 사용자 이름을 클릭한 다음 설정을 선택합니다.
    
    ![설정이라고 적힌 도구 설명이 있는 기어 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/config_oauth_einstein_cxapp_setup.png)
2. 왼쪽 탐색 열에서 "cors"를 검색하고 CORS를 선택합니다.
    
    ![CORS를 검색어로 입력한 검색 필드이며, CORS 검색 결과가 표시되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/config_cors_einstein_search.png)
3. CORS의 Allowed Origins List(허용된 원본 목록) 섹션에서 New(새로 만들기)를 클릭합니다.
    
    ![허용된 원본 목록이 표시되어 있고 새로 만들기 단추 위로 커서를 마우스오버한 CORS 설정 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/config_cors_einstein_new.png)
4. CORS Allowed Origin List Edit(CORS 허용된 원본 목록 편집)에 "https://"로 시작되는 Tableau Server의 URL을 입력합니다.
    
    ![원래 URL 패턴을 입력하고 저장 단추 위로 커서를 마우스오버한 CORS 설정 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/config_cors_einstein_allow_list.png)
    
    URL 패턴에 대한 자세한 내용은 Salesforce 개발자 설명서([https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend_code_cors.htm))를 참조하십시오.
5. 저장을 클릭합니다.