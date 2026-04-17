async function getFile() {
  // Open file picker and destructure the result the first handle
  const [fileHandle] = await window.showOpenFilePicker();
  const file = await fileHandle.getFile();
  return file;
}
//Der untenstehende Code erlaubt es dem Benutzer, eine Datei aus dem Dateiauswahldialog auszuwählen.

// await wartet bis nicht mehr stuck ist
//https://www.youtube.com/watch?v=8aGhZQkoFbQ

// changedHandle
//Eine Referenz auf den Dateisystem-Handle, bei dem die Änderung beobachtet wurde.

//Für das für Benutzer sichtbare Dateisystem kann dies ein FileSystemFileHandle oder ein FileSystemDirectoryHandle sein.
//Für das Origin Private File System (OPFS) kann es ein FileSystemFileHandle, ein FileSystemDirectoryHandle oder ein FileSystemSyncAccessHandle sein.
//Diese Eigenschaft wird null sein für Aufzeichnungen mit einem Typ "disappeared", "errored" oder "unknown".

//relativePathComponents
//Ein Array, das die Pfadkomponenten enthält, die den relativen Dateipfad vom root zum changedHandle bilden, einschließlich des changedHandle-Dateinamens.

//relativePathMovedFrom
//Ein Array, das die Pfadkomponenten enthält, die den relativen Dateipfad vom root zum früheren Speicherort des changedHandle bilden, im Fall von Beobachtungen mit einem Typ "moved". Wenn der Typ nicht "moved" ist, wird diese Eigenschaft null sein.

//root
//Eine Referenz auf den root-Dateisystem-Handle, also den, der an den observe()-Aufruf übergeben wurde, der die Beobachtung gestartet hat. Auch hier kann es sich um ein FileSystemFileHandle, FileSystemDirectoryHandle oder FileSystemSyncAccessHandle handeln.

//type
//Ein String, der den Typ der beobachteten Änderung darstellt. Mögliche Werte sind:

//appeared
//Die Datei oder das Verzeichnis wurde erstellt oder in die root-Dateistruktur verschoben.

//disappeared
//Die Datei oder das Verzeichnis wurde gelöscht oder aus der root-Dateistruktur verschoben. Um herauszufinden, welche Datei oder welches Verzeichnis verschwunden ist, können Sie die Eigenschaft relativePathComponents abfragen.

//errored
//Ein Fehlerzustand ist im beobachteten Verzeichnis aufgetreten. Dies kann eintreten, wenn:

//Die Beobachtung nicht mehr gültig ist. Dies kann geschehen, wenn der beobachtete Handle (also der root der Beobachtung) gelöscht oder verschoben wird. In diesem Fall wird eine "disappeared"-Beobachtung aufgezeichnet, gefolgt von einer "errored"-Beobachtung. In solchen Fällen können Sie die Beobachtung des Dateisystems möglicherweise mit FileSystemObserver.disconnect() beenden.
//Das Maximum an Beobachtungen pro Origin erreicht ist. Diese Grenze hängt vom Betriebssystem ab und ist im Voraus nicht bekannt. Wenn dies passiert, kann die Seite entscheiden, erneut zu versuchen, obwohl es keine Garantie gibt, dass das Betriebssystem genügend Ressourcen freigeben wird.
//Die Berechtigung zum Zugriff auf das Verzeichnishandle oder Dateihandle entfernt wird.
//modified
//Die Datei oder das Verzeichnis wurde geändert.

//moved
//Die Datei oder das Verzeichnis wurde innerhalb der root-Dateistruktur verschoben.

//Hinweis: Unter Windows werden "moved"-Beobachtungen nicht zwischen Verzeichnissen unterstützt. Sie werden als "disappeared"-Beobachtung im Quellverzeichnis und als "appeared"-Beobachtung im Zielverzeichnis gemeldet.

//unknown
//Gibt an, dass einige Beobachtungen verpasst wurden. Wenn Sie Informationen darüber erhalten möchten, was sich in den verpassten Beobachtungen geändert hat, können Sie möglicherweise auf das Abfragen des beobachteten Verzeichnisses zurückgreifen.