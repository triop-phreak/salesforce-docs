---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f72d6aa15d626deffedaf1eee48b2350c85a21ad85f296a1092314e258fabdda
title: Tableau Mobile 앱 보안 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/mobile_security_settings-admin.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/mobile_security_settings-admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11f0a3623141f108c24ff81be29b0778e530b1dd5d9350651276f660760e7c5e
description: Configure Tableau Mobile app security settings for a Tableau Cloud site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Mobile 앱 보안 설정

Tableau Mobile 앱에 대한 Tableau Server 보안 정책을 조정할 수 있습니다. 이러한 정책은 휴대기기가 손상되었는지 여부를 확인하고 Tableau Mobile 앱과의 특정 상호 작용을 제한함으로써 데이터를 안전하게 유지하는 데 도움이 됩니다.

정책은 Tableau Mobile의 표준 버전에만 적용되며 앱의 MAM 버전에는 적용되지 않습니다. MAM 앱을 배포한 경우 MAM 시스템 설정에 더해 Tableau Mobile과 관련된 를 사용하여 앱을 보호하십시오.

## 보안 설정

Tableau Server의 사이트 설정 페이지로 이동하거나 REST API를 사용하여 Tableau Mobile에 대한 보안 설정을 구성합니다. REST API에 대한 자세한 내용은 REST API 도움말에서 [모바일 설정 참조(영문)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_mobile_settings.htm)를 참조하십시오.

사이트 설정 페이지에 액세스하려면:

1. 관리자로 Tableau Server 사이트에 로그인합니다.
2. 탐색 패널에서 설정을 선택합니다.
3. 모바일 탭을 선택합니다.

Server 2023.1부터 휴대기기 보안 관련 설정을 사용할 수 있습니다.

이러한 설정에는 다음 조건을 감지하는 것이 포함됩니다.

- 탈옥 감지
    
    이 설정은 중요 수준에서 기본적으로 사용되도록 설정되며 탈옥하거나 루팅된 기기에서 앱이 실행되고 있는지 여부를 감지합니다.
- 멀웨어 감지(Android 기기만 해당)
    
    이 설정은 중요 수준에서 기본적으로 사용되도록 설정되며 기기에 멀웨어가 있는지 여부를 감지합니다.
    
    > [!IMPORTANT]
    > 
    > 2025년 9월부터 Tableau Mobile에서는 멀웨어 감지 설정에 대한 지원이 사용 중지되었습니다. 멀웨어 감지 설정은 2025년 9월에 Tableau Cloud 설정 페이지에서 제거되고, Tableau Server 버전 2025.2.3의 Tableau Server 설정 페이지에서 제거되었습니다. 이전 버전의 Tableau Server에서 멀웨어 감지 설정을 구성해도 Tableau Mobile 앱에는 영향을 미치지 않습니다.
- 정책 새로 고침 없는 최대 오프라인 일수
    
    이 설정은 중요 수준에서 기본적으로 사용되도록 설정되며 기본 최대 일수는 14일입니다. 구성된 최대 일수를 초과하여 오프라인인 기기(따라서 정책이 새로 고쳐지지 않는 기기)에서 앱을 사용할 수 있는지 여부를 결정합니다.
- 디버깅 차단
    
    이 설정은 기본적으로 사용되며, 사용하지 않도록 설정할 수 없습니다. 기기에 디버거가 연결되었는지 여부를 감지합니다.
- 화면 공유 및 스크린샷(Android 기기만 해당)
    
    이 설정은 기본적으로 사용되도록 설정되며 Tableau Mobile 앱 사용자가 앱을 통해 스크린샷을 공유하거나 화면 공유를 사용할 수 있는지 여부를 결정합니다.

탈옥 감지 설정의 심각도 수준을 변경할 수 있습니다.

- **경고**: 정책을 적용하고 실패할 경우 해제 가능한 차단 메시지를 표시합니다.
- **오류**: 정책을 적용하고 실패할 경우 문제가 해결될 때까지 차단 메시지를 표시합니다.
- **중요**: 정책을 적용하고 실패할 경우 차단 메시지를 표시하며 앱에서 로그아웃을 처리하거나 공급자를 통해 세션을 지우는 방법을 결정합니다. 이 옵션이 기본값입니다.