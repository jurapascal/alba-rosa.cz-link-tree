<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0:4776E6,100:1E3C72&height=210&section=header&text=Link-tree&fontSize=48&fontAlignY=38&fontColor=ffffff&desc=Alba-rosa.cz&descAlignY=60&descSize=16&animation=fadeIn" alt="Link-tree" width="100%"/>
</p>

# Alba-rosa.cz · Link-tree

> Rozcestníkové stránky odkazů ve stylu Linktree, vlastní pro každou osobu.

🌐 **Živý web:** <https://alba-rosa.cz/link-tree/pascal.jura/> (ukázka)  
📂 **Kolekce:** Alba-rosa.cz  
👤 **Autor:** [@jurapascal](https://github.com/jurapascal)

---

## O projektu

Jednoduché „link-in-bio" stránky — každá osoba má vlastní podstránku s odkazy
(`/link-tree/<jmeno>/`). Vhodné pod odkaz v biu na sociálních sítích.

## Technologie

- **HTML / CSS / JS**, statické stránky

## Nasazení

<!-- ftp:start -->
Nasazuje se **automaticky přes GitHub Actions** (workflow `Deploy`) po každém pushi do `main`. Nahrávají se jen změněné soubory, výsledek přijde na Discord. Co se nenahrává a co je jen na serveru, je v `.github/deploy.json`.

**FTP účet** (jen pro tuto aplikaci, vidí jen její složku):

Server: 237642.w42.wedos.net (FTPS, explicitní TLS, port 21)  
Login: w237642_ghlinktree  
Heslo: jen v GitHub secrets (`FTP_PASSWORD`), repo je veřejné  
Složka: /www/domains/alba-rosa.cz/link-tree/  
Web: https://alba-rosa.cz/link-tree/pascal.jura/
<!-- ftp:end -->

FTP na Wedos, podsložka `/link-tree/` domény alba-rosa.cz.
