<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Shared site chrome and page primitives (Nav, Footer, PageHero, Section, Placeholder, meta) live in src/components/site.tsx; project/article data in src/lib/content.ts — keeps pages consistent.
- Uploaded project imagery and model tables are served through imported Lovable Asset pointers — preserves the original media without storing binaries in source.
