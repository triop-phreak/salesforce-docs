---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f14d3fdd0f948775275dc8b520f218a1f2ae9b845c9827cef3f0373c7f45702
title: 초대 이메일 언어 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/email_language.md
canonical_url: https://help.tableau.com/current/online/ko-kr/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed7bedd079047753d589400b889901f0fad6d70993c6353fcd10cba629a53a2e
description: Set the default language for invitation emails.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 초대 이메일 언어 설정

Tableau Cloud 사이트 또는 TCM(Tableau Cloud Manager) 테넌트에 새 사용자를 추가할 때 전송되는 사이트 초대 이메일(환영 알림이라고도 함)의 기본 언어를 설정할 수 있습니다.초대 이메일 알림에 단일 언어를 설정하거나 Tableau REST API 또는 TCM REST API를 통해 사용자별로 언어를 설정할 수 있습니다.

## 방법 1: 사이트 수준 기본 언어 구성(Tableau Cloud만 해당)

사이트 수준 이메일 언어 설정을 사용하면 모든 사이트 초대 이메일 알림에 특정 언어를 적용할 수 있습니다.개별 언어가 구성되지 않은 모든 사용자(모든 신규 사용자 포함)의 새 초대 이메일 알림에는 기본 언어가 사용됩니다.기본 언어가 설정되지 않은 경우 사용자의 초대 이메일 알림은 영어(미국)로 전송됩니다.

1. 사이트 관리자로 [Tableau Cloud](https://online.tableau.com/)에 로그인합니다.
2. 왼쪽 탐색 패널에서 설정으로 이동한 다음 이메일 언어까지 스크롤합니다.
3. 언어 드롭다운 메뉴에서 사이트 초대 이메일 알림에 사용할 언어를 선택합니다.
4. 저장을 클릭합니다.

## 방법 2: 사용자별 언어 구성

이 방법을 사용하면 지역 팀의 멤버와 같은 개별 사용자의 언어를 구성할 수 있습니다.사용자에 대해 설정된 언어가 없는 경우 사용자의 초대 이메일 알림은 영어(미국)로 전송됩니다.

### Tableau Cloud

사이트 관리자는 Tableau REST API를 사용하여 특정 사용자의 언어를 설정할 수 있습니다.이 방식으로 구성된 언어는 해당 사용자의 초대 이메일 알림에 대한 사이트 수준 이메일 언어 설정보다 우선 적용됩니다.

자세한 내용은 [사이트에 사용자 추가](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) 및 [사용자 업데이트](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_users_and_groups.htm#update_user) 메서드를 참조하십시오.

### TCM(Tableau Cloud Manager)

Cloud 관리자는 TCM REST API를 사용하여 테넌트 및 사이트 내 특정 사용자의 언어를 설정할 수 있습니다.TCM 사용자(Cloud 관리자)의 언어를 설정하면 테넌트 수준 초대 이메일 알림의 언어가 설정됩니다.사이트 사용자의 언어를 설정하면 사이트 수준의 초대 이메일 알림에 사용되는 언어가 설정되며, 기존에 지정되어 있을 수 있는 사이트 수준의 기본 이메일 언어 설정보다 우선 적용됩니다.

자세한 내용은 [테넌트 사용자 추가](https://help.tableau.com/current/api/cloud-manager/ko-kr/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) 및 [테넌트 사용자 업데이트](https://help.tableau.com/current/api/cloud-manager/ko-kr/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole) 메서드를 참조하십시오.