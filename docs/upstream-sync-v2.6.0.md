# Vendetta v2.6.0 Sync / 同步记录

Date / 日期: 2026-12-06

## Source / 来源

- Upstream tag: `nexmoe/VidBee` `v2.6.0` (`a867bf9`)
- Fork baseline: `Vendetta-86/VidBee` `v2.4.0-vendetta.1`

## Integrated / 已合入

- Upstream v2.5.0 and v2.6.0 desktop, search, subscription, media transformation, packaging, and build improvements.
- Vendetta YouTube cookie fallback, metadata request isolation, playlist quality selection, and title-only filenames remain intact.
- Embedded subtitle downloads continue to avoid separate VTT sidecars.

## Skipped / 已跳过

- Microsoft Store submission workflow and helper, because the store application identity belongs to the upstream publisher.

## Verification / 验证

- `pnpm run check` passed; one existing React hook warning remains in `TranscriptCaptionsPane.tsx`.
- Fourteen focused YouTube cookie, metadata isolation, subtitle sidecar, and filename tests passed.
- Fork release `v2.6.0-vendetta.1` was published on 2026-12-12 after Windows, macOS, and Linux builds passed.
