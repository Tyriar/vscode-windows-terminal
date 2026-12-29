import { DriveCase } from './interfaces';

const DRIVE_PATH_REGEX = /^[a-zA-Z]:(?:$|[\\/])/;

export function applyDriveCase(cwd: string, driveCase: DriveCase): string {
  if (!DRIVE_PATH_REGEX.test(cwd)) {
    return cwd;
  }
  if (driveCase === 'upper') {
    return cwd[0].toUpperCase() + cwd.slice(1);
  }
  if (driveCase === 'lower') {
    return cwd[0].toLowerCase() + cwd.slice(1);
  }
  return cwd;
}
