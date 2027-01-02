---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9789ffaac904d8de0fcf25d654450bde910a2c768bfdc98d81ddc46af8af6a06
title: 타사 쿠키 오류
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c1feb4fc87e0036142c1d3fc73be61dd407974e87e4aedd8b00f3e09c40207a
description: Resolve third-party and first-party cookie restriction errors.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 쿠키 제한 오류

사용자가 Tableau Server에 로그인할 때 세션 쿠키가 로컬 브라우저에 저장됩니다. 저장된 쿠키를 통해 Tableau Server에서는 로그인한 사용자가 인증을 받고 서버에 액세스할 수 있도록 유지 관리합니다. 쿠키는 브라우저 주소 표시줄과 같은 도메인 또는 하위 도메인으로 설정되므로 자사 쿠키로 간주됩니다. 사용자의 브라우저가 자사 쿠키를 차단하도록 구성되어 있으면 Tableau Server에 로그인할 수 없습니다.

사용자가 내장된 뷰를 통해 또는 신뢰할 수 있는 인증이 구성된 환경에서 Tableau Server에 로그인할 때도 마찬가지로 쿠키가 저장됩니다. 그러나 이 경우에는 브라우저가 쿠키를 타사 쿠키로 처리합니다. 브라우저 주소 표시줄에 표시된 것과 다른 도메인으로 쿠키가 설정되었기 때문입니다. 사용자의 웹 브라우저가 타사 쿠키를 차단하도록 설정되면 Tableau Server에 대한 인증이 실패합니다. 이런 상황을 막으려면 웹 브라우저가 타사 쿠키를 허용하도록 구성되어 있어야 합니다.