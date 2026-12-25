# Ruzyne

## Noční útěk · 0.2

[Spustit hru](https://rascalvista.github.io/Ruzyne/)

Příběh propojuje tři kapitoly. V Cele 2 prozkoumej předměty klepnutím. V kapitole Mezi ploty seber dva klíče a projdi východní bránou. V Honičce dojeď k hotelu International. Na výzvu u garáží znovu stiskni levou šipku.

- Bludiště se ovládá směrovým křížem nebo šipkami, Ctrl položí buřt a Shift použije kleště.
- V autě zatáčej šipkami, brzdí šipka dolů, mezerník zapne nitro.
- V Arkádě můžeš hrát bludiště a honičku samostatně. Oblečení koupíš v menu bludiště.
- Příběh ukládá stav cely mimo souboje a meziscény. Další dvě kapitoly se obnovují od začátku dané kapitoly. Odměna v cigaretách se při opakování zvýší jen o rozdíl proti dosavadnímu maximu v kapitole.
- Starý profil z Netlify přenes pomocí funkce Záloha v bludišti. Záloha bludiště nezahrnuje příběhové checkpointy ani statistiky honičky.

Statický web bez sestavení. Pro místní spuštění použij `python3 -m http.server 8000` a otevři http://localhost:8000/. GitHub Pages používají větev main a kořen repozitáře. Při každém vydání zvyš verzi cache v sw.js. Hra se po prvním úplném načtení uloží do prohlížeče pro hraní offline.
