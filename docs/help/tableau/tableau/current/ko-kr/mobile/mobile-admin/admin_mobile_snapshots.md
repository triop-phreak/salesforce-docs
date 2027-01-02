---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a6f2f875a0d1445632dca26740d594ce7f72d949664ec36e6e1f9e14e78b15c
title: 기기에서 Tableau Mobile 데이터 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/mobile/mobile-admin/admin_mobile_snapshots.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/ko-kr/admin_mobile_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa1da4aab8ebc888877824b383217bc6bf51281f6162471388906e109441abb5
description: 모바일 사용자가 Tableau Server 또는 Tableau Cloud에서 콘텐츠를 사용할 때 서버는 기초 비즈니스 데이터를 처리하고 Tableau Mobile 앱은 데이터를 렌더링하여 표시합니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 기기에서 Tableau Mobile 데이터 관리

## 캐시된 미리 보기 및 메타데이터 이해

모바일 사용자가 Tableau Server 또는 Tableau Cloud에서 콘텐츠를 사용할 때 서버는 기초 비즈니스 데이터를 처리하고 Tableau Mobile 앱은 데이터를 렌더링하여 표시합니다. 콘텐츠를 보다 빠르게 표시하기 위해 Tableau Mobile에서는 다음과 같은 콘텐츠를 사용자 기기의 캐시에 보관합니다.

- 시작 페이지, 즐겨 찾는 통합 문서 및 뷰로 설정된 통합 문서 및 뷰의 미리 보기와 즐겨찾기 모음에 있는 통합 문서 및 뷰
- 이름 및 서버와의 마지막 동기화 시간과 같은 즐겨 찾는 통합 문서 및 뷰에 대한 메타데이터

이 콘텐츠는 다른 중요한 데이터와 함께 Tableau Mobile을 통해 암호화됩니다. 자세한 내용은 [모바일 장치의 데이터 암호화](https://help.tableau.com/current/mobile/mobile-admin/ko-kr/admin_mobile_secure_communication.htm#encryption-at-rest)를 참조하십시오.

추가적인 보호를 위해 다음과 같은 경우 로컬에 저장된 데이터가 완전히 삭제됩니다.

- 사용자가 서버에서 로그아웃하거나 Tableau Mobile 앱을 삭제한 경우
- Tableau Server 또는 Tableau Cloud에서 사용자 계정이 제거된 사용자가 Tableau Mobile에서 로그인하려는 경우

통제력을 극대화하려면 Tableau Mobile 앱과 모든 관련 오프라인 콘텐츠를 삭제할 수 있게 해 주는 MDM 또는 MAM 시스템을 사용하여 기기를 관리하는 것이 좋습니다.

## 사이트의 오프라인 미리 보기 사용 안 함

기본적으로 오프라인 미리 보기는 모든 사이트에서 사용하도록 설정됩니다. Tableau 관리자는 특정 사이트에 대해 오프라인 미리 보기를 사용하지 않도록 설정하여 통합 문서 및 뷰가 사용자 기기에 저장되는 것을 방지할 수 있습니다. 오프라인 미리 보기를 사용하지 않는 경우 Tableau Mobile에 미리 보기가 저해상도 축소판 이미지로만 표시되어 데이터의 세부 정보가 숨겨집니다.

1. 웹 브라우저에서 서버 및 사이트에 관리자로 로그인합니다.
2. 탐색 패널에서 설정을 선택합니다.
3. Tableau Mobile의 설정에서 오프라인 미리 보기 사용을 선택 취소합니다.

**참고:** 개별 사용자는 [앱 설정](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_get_started.htm#Change)에서도 오프라인 미리 보기를 사용하지 않도록 설정할 수 있습니다.

## Tableau Server로 클라이언트 쪽 렌더링 최적화

Tableau Server 관리자는 휴대기기 대신 서버에서 뷰를 렌더링할 시기를 제어하여 성능을 최적화할 수 있습니다. 선택은 마크, 행, 열 등의 수로 결정되는 뷰의 복잡성에 따라 다릅니다. 뷰가 덜 복잡한 경우 휴대기기에서 뷰를 렌더링하는 것이 빠릅니다. 하지만 뷰가 복잡한 경우에는 Tableau Server로 요청을 보내 서버의 컴퓨팅 성능을 활용하는 것이 훨씬 빠릅니다.

서버 관리자는 휴대기기에서 복잡성 임계값을 조정하여 클라이언트 쪽 렌더링이 실행되는 시점을 구성할 수 있습니다. 예를 들어 휴대기기에서 뷰가 느리게 표시되는 경우 휴대기기의 임계값을 낮출 수 있습니다. 또는 Tableau Server로 전달되는 요청 수를 줄이기 위해 임계값을 늘릴 수도 있습니다.

기본적으로 휴대기기에 대한 복잡성 임계값은 60입니다. 복잡성 임계값을 조정하려면 Tableau Services Manager에 대한 다음 명령줄 인터페이스를 입력합니다.

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v [new value]`

예를 들어 모바일 임계값을 40으로 변경하려면 다음 명령을 입력합니다.

`tsm configuration set -k vizqlserver.browser.render_threshold_mobile -v 40`

자세한 내용은 Tableau Server 도움말에서 다음 항목을 참조하십시오.

- [클라이언트 쪽 렌더링 구성](https://help.tableau.com/current/server/ko-kr/browser_rendering.htm)
- [TSM configuration set 옵션](https://help.tableau.com/current/server/ko-kr/cli_configuration-set_tsm.htm)