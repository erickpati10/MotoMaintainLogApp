import * as FileSystem from 'expo-file-system/legacy';
const PHOTO_FOLDER = 'motorcycle-photos';
function getFileExtension(uri, fileName) {
    const uriWithoutQuery = uri.split('?')[0] ?? uri;
    const candidate = fileName ?? uriWithoutQuery.split('/').pop() ?? '';
    const match = candidate.match(/\.([a-zA-Z0-9]{2,5})$/);
    const extension = match?.[1]?.toLowerCase();
    return extension ? `.${extension}` : '.jpg';
}
export async function saveMotorcyclePhoto(sourceUri, fileName) {
    if (!FileSystem.documentDirectory)
        return sourceUri;
    const directory = `${FileSystem.documentDirectory}${PHOTO_FOLDER}/`;
    await FileSystem.makeDirectoryAsync(directory, { intermediates: true });
    const extension = getFileExtension(sourceUri, fileName);
    const destination = `${directory}motorcycle-${Date.now()}${extension}`;
    await FileSystem.copyAsync({ from: sourceUri, to: destination });
    return destination;
}
export async function deleteMotorcyclePhoto(uri) {
    if (!uri || !FileSystem.documentDirectory)
        return;
    if (!uri.startsWith(FileSystem.documentDirectory))
        return;
    await FileSystem.deleteAsync(uri, { idempotent: true });
}
